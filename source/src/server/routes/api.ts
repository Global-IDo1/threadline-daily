import { Hono } from 'hono';
import { redis, reddit } from '@devvit/web/server';
import { getDailyPuzzle, toPublicPuzzle, validateLinks, calculateScore, summarizeCommunity, type Validation } from '../core/game';

export const api = new Hono();

function activePuzzle() {
  // A stable post always serves the current UTC challenge, including when
  // someone opens an older permalink. The subreddit shares one daily board.
  return getDailyPuzzle();
}

function leaderboardKey(date: string): string {
  return `threadline:daily:${date}`;
}

async function readLeaderboard(key: string) {
  // The demo subreddit is limited to fewer than 200 members, so reading the
  // bounded daily set and taking its highest five is inexpensive and explicit.
  const rows = await redis.zRange(key, 0, 999, { by: 'rank' });
  return rows.slice(-5).reverse().map((row, index) => ({
    place: index + 1,
    username: row.member,
    score: row.score,
  }));
}

async function readCommunity(puzzle: ReturnType<typeof getDailyPuzzle>) {
  const prefix = `threadline:community:${puzzle.date}`;
  const [playersRaw, correctRaw] = await Promise.all([
    redis.get(`${prefix}:players`),
    redis.get(`${prefix}:correct`),
  ]);
  const voteRows = await Promise.all(
    puzzle.replies.map((reply) => redis.zRange(`${prefix}:votes:${reply.id}`, 0, 2, { by: 'rank' })),
  );
  const votesByReply = Object.fromEntries(
    puzzle.replies.map((reply, index) => [
      reply.id,
      Object.fromEntries((voteRows[index] ?? []).map((row) => [row.member, row.score])),
    ]),
  );
  return summarizeCommunity(puzzle, Number(playersRaw) || 0, Number(correctRaw) || 0, votesByReply);
}

api.get('/puzzle', async (c) => {
  const puzzle = activePuzzle();
  let previousResult = null;
  try {
    const username = await reddit.getCurrentUsername();
    if (username) {
      const stored = await redis.get(`threadline:attempt:${puzzle.date}:${username}`);
      if (stored) previousResult = JSON.parse(stored);
    }
  } catch (error) {
    console.error('Threadline previous-attempt lookup failed:', error);
  }
  return c.json({ puzzle: toPublicPuzzle(puzzle), previousResult });
});

api.get('/leaderboard', async (c) => {
  const puzzle = activePuzzle();
  try {
    return c.json({ date: puzzle.date, entries: await readLeaderboard(leaderboardKey(puzzle.date)) });
  } catch (error) {
    console.error('Threadline leaderboard read failed:', error);
    return c.json({ date: puzzle.date, entries: [], unavailable: true });
  }
});


api.get('/community', async (c) => {
  const puzzle = activePuzzle();
  const username = await reddit.getCurrentUsername();
  if (!username) return c.json({ error: 'Sign in to see the community reconstruction.' }, 401);

  const priorAttempt = await redis.get(`threadline:attempt:${puzzle.date}:${username}`);
  if (!priorAttempt) {
    return c.json({ error: 'Complete today\'s puzzle before viewing the community reconstruction.' }, 403);
  }

  try {
    return c.json(await readCommunity(puzzle));
  } catch (error) {
    console.error('Threadline community snapshot read failed:', error);
    return c.json({ error: 'The community reconstruction is temporarily unavailable.' }, 503);
  }
});

api.post('/start', async (c) => {
  const puzzle = activePuzzle();
  const username = await reddit.getCurrentUsername();
  const now = Date.now();

  // Guests can play without being ranked. Their timer is client-local.
  if (!username) return c.json({ startedAt: now, tracked: false });

  const key = "threadline:start:" + puzzle.date + ":" + username;
  const expiration = new Date(now + 24 * 60 * 60 * 1000);

  // SET NX is an atomic Redis claim. Devvit transaction clients queue commands,
  // so transaction.get() does not return the stored value directly.
  const claimed = await redis.set(key, String(now), { nx: true, expiration });
  if (!claimed) {
    const existing = await redis.get(key);
    if (existing) return c.json({ startedAt: Number(existing), tracked: true });
    return c.json({ error: 'The timer could not start. Tap once more.' }, 409);
  }

  return c.json({ startedAt: now, tracked: true });
});

api.post('/submit', async (c) => {
  const puzzle = activePuzzle();
  const body = await c.req.json<{ puzzleId?: unknown; links?: unknown; startedAt?: unknown }>();
  if (body.puzzleId !== puzzle.id || !body.links || typeof body.links !== 'object' || Array.isArray(body.links)) {
    return c.json({ error: 'This puzzle has changed. Reload today\'s thread and try again.' }, 400);
  }
  const links = body.links as Record<string, string>;

  let validation: Validation;
  try {
    validation = validateLinks(puzzle, links);
  } catch (error) {
    return c.json({ error: error instanceof Error ? error.message : 'Invalid answer.' }, 400);
  }

  const username = (await reddit.getCurrentUsername()) ?? undefined;
  let elapsedSeconds: number;
  let streak = 0;
  if (username) {
    const startKey = `threadline:start:${puzzle.date}:${username}`;
    const startedAt = Number(await redis.get(startKey));
    if (!Number.isFinite(startedAt) || startedAt <= 0) {
      return c.json({ error: 'Your timer was not started. Make one connection and try again.' }, 400);
    }
    elapsedSeconds = Math.max(1, Math.min(900, Math.floor((Date.now() - startedAt) / 1000)));
  } else {
    // Guests are not ranked, so their client-visible start timestamp may be
    // used for the result card. It never influences a leaderboard.
    const guestStartedAt = typeof body.startedAt === 'number' ? body.startedAt : Number.NaN;
    elapsedSeconds = Number.isFinite(guestStartedAt)
      ? Math.max(1, Math.min(900, Math.floor((Date.now() - guestStartedAt) / 1000)))
      : 900;
  }

  const score = calculateScore(validation.correct, validation.total, elapsedSeconds);
  const result = {
    date: puzzle.date,
    correct: validation.correct,
    total: validation.total,
    elapsedSeconds,
    score,
    rank: null as number | null,
    username: username ?? null,
    streak,
    details: validation.details,
    entries: [] as Array<{ place: number; username: string; score: number }>,
  };

  if (!username) return c.json(result);

  const attemptKey = `threadline:attempt:${puzzle.date}:${username}`;
  const boardKey = leaderboardKey(puzzle.date);
  const streakKey = `threadline:streak:${username}`;
  const previousStreakRaw = await redis.get(streakKey);
  let previousStreak: { lastDate?: string; count?: number } = {};
  try {
    if (previousStreakRaw) previousStreak = JSON.parse(previousStreakRaw) as { lastDate?: string; count?: number };
  } catch {
    previousStreak = {};
  }
  const previousDate = new Date(Date.parse(`${puzzle.date}T00:00:00.000Z`) - 86_400_000).toISOString().slice(0, 10);
  streak = previousStreak.lastDate === previousDate ? Math.max(0, Number(previousStreak.count) || 0) + 1 : 1;
  result.streak = streak;
  // Redis SET NX atomically claims one scored attempt per Reddit user and UTC day.
  const expiration = new Date(Date.now() + 90 * 24 * 60 * 60 * 1000);
  const claimed = await redis.set(attemptKey, JSON.stringify(result), { nx: true, expiration });
  if (!claimed) {
    const prior = await redis.get(attemptKey);
    if (prior) return c.json(JSON.parse(prior));
    return c.json({ error: 'Your result is already being saved. Reload the puzzle.' }, 409);
  }

  try {
    await redis.expire(boardKey, 35 * 24 * 60 * 60);
    await redis.zAdd(boardKey, { member: username, score });

    // The NX attempt claim above guarantees one contribution per signed-in
    // Reddit account per UTC day. Only anonymous totals are stored.
    const communityPrefix = `threadline:community:${puzzle.date}`;
    const communityKeys = [
      `${communityPrefix}:players`,
      `${communityPrefix}:correct`,
      ...puzzle.replies.map((reply) => `${communityPrefix}:votes:${reply.id}`),
    ];
    await redis.incrBy(`${communityPrefix}:players`, 1);
    await redis.incrBy(`${communityPrefix}:correct`, validation.correct);
    await Promise.all(
      puzzle.replies.map((reply) =>
        redis.zIncrBy(`${communityPrefix}:votes:${reply.id}`, links[reply.id]!, 1),
      ),
    );
    await Promise.all(communityKeys.map((key) => redis.expire(key, 35 * 24 * 60 * 60)));
    const [currentRank, total] = await Promise.all([redis.zRank(boardKey, username), redis.zCard(boardKey)]);
    result.rank = typeof currentRank === 'number' ? total - currentRank : null;
    result.entries = await readLeaderboard(boardKey);
    await redis.set(attemptKey, JSON.stringify(result), { expiration });
    await redis.set(streakKey, JSON.stringify({ lastDate: puzzle.date, count: streak }), { expiration });
    await redis.del("threadline:start:" + puzzle.date + ":" + username);
  } catch (error) {
    // Keep the NX claim so a retry cannot create a second scored attempt.
    console.error('Threadline result persistence was incomplete:', error);
  }
  return c.json(result);
});
