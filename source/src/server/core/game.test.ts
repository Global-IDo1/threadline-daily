import test from 'node:test';
import assert from 'node:assert/strict';
import { getDailyPuzzle, getPuzzleForDate, toPublicPuzzle, validateLinks, calculateScore, summarizeCommunity } from './game';
import { PUZZLES } from '../data/puzzles';

void test('daily puzzle is deterministic for a UTC date', () => {
  const a = getDailyPuzzle(new Date('2026-11-28T12:00:00.000Z'));
  const b = getDailyPuzzle(new Date('2026-11-28T23:59:00.000Z'));
  assert.equal(a.id, b.id);
  assert.equal(a.date, '2026-11-28');
});

void test('the stable post advances at UTC midnight without a manual repost', () => {
  const beforeMidnight = getDailyPuzzle(new Date('2026-11-28T23:59:59.000Z'));
  const afterMidnight = getDailyPuzzle(new Date('2026-11-29T00:00:00.000Z'));
  assert.equal(beforeMidnight.date, '2026-11-28');
  assert.equal(afterMidnight.date, '2026-11-29');
  assert.notEqual(beforeMidnight.id, afterMidnight.id);
  assert.throws(() => getPuzzleForDate('2026-02-30'));
});

void test('every authored puzzle has three unique one-to-one connections', () => {
  const slugs = new Set<string>();
  for (const puzzle of PUZZLES) {
    assert.equal(slugs.has(puzzle.slug), false, `duplicate slug: ${puzzle.slug}`);
    slugs.add(puzzle.slug);
    assert.equal(puzzle.parents.length, 3, puzzle.slug);
    assert.equal(puzzle.replies.length, 3, puzzle.slug);
    assert.equal(new Set(puzzle.parents.map((parent) => parent.id)).size, 3, puzzle.slug);
    assert.equal(new Set(puzzle.replies.map((reply) => reply.id)).size, 3, puzzle.slug);
    const links = Object.fromEntries(puzzle.replies.map((reply) => [reply.id, reply.answer]));
    const result = validateLinks(puzzle, links);
    assert.equal(result.correct, puzzle.replies.length, puzzle.slug);
  }
  assert.equal(PUZZLES.length, 30, 'keep a full month of authored daily content');
  for (const puzzle of PUZZLES) {
    for (const reply of puzzle.replies) {
      assert.ok(puzzle.parents.some((parent) => parent.id === reply.answer), `${puzzle.slug}: unknown answer parent`);
      assert.ok(reply.explanation.trim().length >= 20, `${puzzle.slug}: explanation too short`);
    }
  }
});

void test('public puzzle data never exposes answer keys or explanations', () => {
  const publicPuzzle = toPublicPuzzle(getDailyPuzzle(new Date('2026-11-28T12:00:00.000Z')));
  for (const reply of publicPuzzle.replies) {
    assert.equal('answer' in reply, false);
    assert.equal('explanation' in reply, false);
  }
});

void test('invalid duplicate parent assignments are rejected', () => {
  const puzzle = PUZZLES[0]!;
  assert.throws(() => validateLinks(puzzle, { r1: 'a', r2: 'a', r3: 'c' }));
  assert.throws(() => validateLinks(puzzle, { r1: 'a', r2: 'b' }));
  assert.throws(() => validateLinks(puzzle, { r1: 'a', r2: 'b', r3: 'unknown' }));
});


void test('accuracy outweighs speed and speed only breaks equal-accuracy ties', () => {
  assert.ok(calculateScore(3, 3, 900) > calculateScore(2, 3, 1));
  assert.ok(calculateScore(3, 3, 10) > calculateScore(3, 3, 90));
  assert.equal(calculateScore(3, 3, 9_999), 30_000);
  assert.equal(calculateScore(2, 3, -10), 20_899);
});

void test('the authored daily cycle contains thirty distinct dates before repeating', () => {
  const first = getPuzzleForDate('2026-11-28');
  const afterThirty = getPuzzleForDate('2026-12-28');
  const afterTwentyNine = getPuzzleForDate('2026-12-27');
  assert.equal(first.slug, afterThirty.slug);
  assert.notEqual(first.slug, afterTwentyNine.slug);
});


void test('community snapshot aggregates daily choices and reports ties honestly', () => {
  const puzzle = { ...PUZZLES[0]!, date: '2026-11-29' };
  const snapshot = summarizeCommunity(puzzle, 3, 7, {
    r1: { a: 2, b: 1 },
    r2: { b: 3 },
    r3: { a: 2, c: 2 },
  });
  assert.equal(snapshot.players, 3);
  assert.equal(snapshot.meanCorrect, 2.3);
  assert.equal(snapshot.accuracyPercent, 78);
  assert.equal(snapshot.consensusCorrect, 2);
  assert.equal(snapshot.rows[0]?.leaderTag, 'A');
  assert.equal(snapshot.rows[0]?.leaderPercent, 67);
  assert.equal(snapshot.rows[2]?.tied, true);
  assert.equal(snapshot.rows[2]?.leaderTag, null);
});

void test('empty community snapshot does not claim a majority', () => {
  const puzzle = { ...PUZZLES[0]!, date: '2026-11-29' };
  const snapshot = summarizeCommunity(puzzle, 0, 0, {});
  assert.equal(snapshot.players, 0);
  assert.equal(snapshot.meanCorrect, 0);
  assert.equal(snapshot.accuracyPercent, 0);
  assert.equal(snapshot.consensusCorrect, 0);
  assert.equal(snapshot.rows.every((row) => row.leaderTag === null && row.responses === 0), true);
});
