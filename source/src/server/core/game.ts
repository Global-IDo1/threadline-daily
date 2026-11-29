import { PUZZLES, type Puzzle } from '../data/puzzles';

export type PublicPuzzle = Omit<Puzzle, 'replies'> & {
  date: string;
  id: string;
  replies: Array<{ id: string; text: string }>;
};

export function utcDate(now: Date = new Date()): string {
  return now.toISOString().slice(0, 10);
}

export function getPuzzleForDate(date: string): Puzzle & { date: string; id: string } {
  const parsed = Date.parse(`${date}T00:00:00.000Z`);
  if (!Number.isFinite(parsed) || new Date(parsed).toISOString().slice(0, 10) !== date) {
    throw new Error('Invalid puzzle date.');
  }
  const dayNumber = Math.floor(parsed / 86_400_000);
  const puzzle = PUZZLES[((dayNumber % PUZZLES.length) + PUZZLES.length) % PUZZLES.length]!;
  return { ...puzzle, date, id: `${date}:${puzzle.slug}` };
}

export function getDailyPuzzle(now: Date = new Date()): Puzzle & { date: string; id: string } {
  return getPuzzleForDate(utcDate(now));
}

export function toPublicPuzzle(puzzle: Puzzle & { date: string; id: string }): PublicPuzzle {
  return {
    slug: puzzle.slug,
    title: puzzle.title,
    category: puzzle.category,
    prompt: puzzle.prompt,
    date: puzzle.date,
    id: puzzle.id,
    parents: puzzle.parents,
    replies: puzzle.replies.map(({ id, text }) => ({ id, text })),
  };
}

export type Validation = {
  correct: number;
  total: number;
  details: Array<{ replyId: string; correct: boolean; parentId: string; parentTag: string; explanation: string }>;
};

export function validateLinks(puzzle: Puzzle, links: Record<string, string>): Validation {
  const replies = puzzle.replies;
  const replyIds = new Set(replies.map((reply) => reply.id));
  const parentIds = new Set(puzzle.parents.map((parent) => parent.id));
  const suppliedReplyIds = Object.keys(links);
  if (suppliedReplyIds.length !== replies.length || suppliedReplyIds.some((id) => !replyIds.has(id))) {
    throw new Error('Choose a parent for every reply before rebuilding the thread.');
  }
  const chosenParents = Object.values(links);
  if (chosenParents.some((id) => !parentIds.has(id)) || new Set(chosenParents).size !== chosenParents.length) {
    throw new Error('Each reply must connect to a different valid parent comment.');
  }

  const details = replies.map((reply) => {
    const parentId = reply.answer;
    const parent = puzzle.parents.find((item) => item.id === parentId)!;
    return {
      replyId: reply.id,
      correct: links[reply.id] === parentId,
      parentId,
      parentTag: parent.tag,
      explanation: reply.explanation,
    };
  });
  return { correct: details.filter((item) => item.correct).length, total: replies.length, details };
}

/** Accuracy always outweighs speed; time only breaks ties between equal scores. */
export function calculateScore(correct: number, total: number, elapsedSeconds: number): number {
  const safeCorrect = Math.max(0, Math.min(total, Math.floor(correct)));
  const safeElapsed = Math.max(1, Math.min(900, Math.floor(elapsedSeconds)));
  return safeCorrect * 10_000 + (900 - safeElapsed);
}


export type CommunitySnapshot = {
  date: string;
  players: number;
  meanCorrect: number;
  accuracyPercent: number;
  consensusCorrect: number;
  rows: Array<{
    replyId: string;
    position: number;
    responses: number;
    leaderTag: string | null;
    leaderPercent: number;
    tied: boolean;
    consensusCorrect: boolean;
    distribution: Array<{ parentTag: string; votes: number; percent: number }>;
  }>;
};

/** Summarise one anonymous ranked contribution per Reddit account per UTC day. */
export function summarizeCommunity(
  puzzle: Puzzle & { date: string },
  playerCount: number,
  correctConnections: number,
  voteCounts: Record<string, Record<string, number>>,
): CommunitySnapshot {
  const players = Number.isFinite(playerCount) ? Math.max(0, Math.floor(playerCount)) : 0;
  const maximum = players * puzzle.replies.length;
  const correct = players > 0 && Number.isFinite(correctConnections)
    ? Math.max(0, Math.min(maximum, Math.floor(correctConnections)))
    : 0;

  const rows = puzzle.replies.map((reply, index) => {
    const distribution = puzzle.parents.map((parent) => {
      const raw = voteCounts[reply.id]?.[parent.id] ?? 0;
      const votes = Number.isFinite(raw) ? Math.max(0, Math.floor(raw)) : 0;
      return { parentId: parent.id, parentTag: parent.tag, votes, percent: 0 };
    });
    const responses = distribution.reduce((sum, option) => sum + option.votes, 0);
    for (const option of distribution) {
      option.percent = responses > 0 ? Math.round((option.votes / responses) * 100) : 0;
    }

    const ranked = [...distribution].sort(
      (a, b) => b.votes - a.votes || a.parentTag.localeCompare(b.parentTag),
    );
    const highest = ranked[0]?.votes ?? 0;
    const tied = highest > 0 && ranked.filter((option) => option.votes === highest).length > 1;
    const leader = highest > 0 && !tied ? ranked[0]! : null;
    const consensusCorrect = Boolean(leader && leader.parentId === reply.answer);

    return {
      replyId: reply.id,
      position: index + 1,
      responses,
      leaderTag: leader?.parentTag ?? null,
      leaderPercent: leader && responses > 0 ? Math.round((leader.votes / responses) * 100) : 0,
      tied,
      consensusCorrect,
      distribution: distribution.map(({ parentTag, votes, percent }) => ({ parentTag, votes, percent })),
    };
  });

  return {
    date: puzzle.date,
    players,
    meanCorrect: players > 0 ? Math.round((correct / players) * 10) / 10 : 0,
    accuracyPercent: players > 0 ? Math.round((correct / maximum) * 100) : 0,
    consensusCorrect: rows.filter((row) => row.consensusCorrect).length,
    rows,
  };
}
