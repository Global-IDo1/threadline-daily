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

export type CommunityStats = {
  participants: number;
  revealed: boolean;
  replies: Array<{
    replyId: string;
    choices: Array<{ parentId: string; count: number; percentage: number }>;
    leadingParentId: string | null;
  }>;
};

/** Hide the subreddit distribution until three unique ranked attempts exist. */
export function summarizeCommunityVotes(replyIds: string[], parentIds: string[], rawCounts: Record<string, number>, rawParticipants: number): CommunityStats {
  const participants = Math.max(0, Math.floor(Number(rawParticipants) || 0));
  if (participants < 3) return { participants, revealed: false, replies: [] };
  const replies = replyIds.map((replyId) => {
    const choices = parentIds.map((parentId, index) => ({
      parentId,
      count: Math.max(0, Math.floor(Number(rawCounts[replyId + ':' + parentId]) || 0)),
      index,
    })).sort((a, b) => b.count - a.count || a.index - b.index)
      .map(({ parentId, count }) => ({ parentId, count, percentage: Math.round((count / participants) * 100) }));
    return { replyId, choices, leadingParentId: choices[0] && choices[0].count > 0 ? choices[0].parentId : null };
  });
  return { participants, revealed: true, replies };
}