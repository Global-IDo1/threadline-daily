# Threadline — Daily Thread Reconstruction

**A daily Reddit-native puzzle about the thing Reddit does better than anywhere else: threaded conversation.** Three replies have been detached from their parent comments. Players reconnect each reply to the correct parent using context clues, then compare their result with the subreddit leaderboard.

## Why this belongs on Reddit

- The core mechanic is built around nested comments, not a generic trivia format.
- Players reconstruct a conversation tree and are invited to discuss their reasoning in the post comments without spoiling the answer.
- Thirty original, hand-authored scenarios rotate by UTC date, providing more than four weeks of daily content before the first repeat.
- Each subreddit installation gets its own daily leaderboard and consecutive-day streak.
- Accuracy is primary; server-measured completion time is only a tie-breaker.
- The interface is tap-first and designed for the Reddit mobile webview; it does not depend on dragging cards or hovering.

## How to play

1. Read the original post prompt and three parent comments.
2. For each scrambled reply, choose the parent comment it responds to.
3. Each parent can be matched once. Choosing an occupied parent swaps the assignments.
4. Submit once to reveal the correct thread and short explanations.
5. Compare your result with the community leaderboard and discuss the puzzle in the Reddit comments.

## The daily loop

A deterministic UTC date selects the same puzzle for everyone on that day. The puzzle advances automatically at UTC midnight. Older post permalinks remain entry points to the current challenge.

Signed-in Reddit players receive one ranked attempt per UTC day. The server records the start timestamp and validates the result; the client cannot supply its own ranked time. Guest play remains available without a leaderboard entry.

## Stack

- Reddit Devvit Web Interactive Posts
- React + TypeScript + Vite
- Hono server routes
- Devvit Redis sorted sets and atomic `SET NX` claims for daily leaderboard scoring and one-attempt enforcement

No paid API, external database, analytics service, or third-party runtime is required.

## Project structure

```text
src/
  client/
    splash.html
    splash.tsx
    game.html
    game.tsx
    index.css
  server/
    data/puzzles.ts
    core/game.ts
    core/game.test.ts
    core/post.ts
    routes/api.ts
    routes/menu.ts
    routes/triggers.ts
    index.ts
```

## Source code

The complete source and configuration for the uploaded 0.0.3 build are included in [threadline-source-0.0.3.zip](https://github.com/Global-IDo1/threadline-daily/blob/main/threadline-source-0.0.3.zip). The archive excludes installed dependencies, generated build output, credentials and local caches.

## Requirements

- Node.js 24.x and npm
- A Reddit account connected to the Reddit Developer Platform
- A subreddit where you can install and playtest the app

## Local quality checks

```bash
npm install
npm run test:unit
npm run test:types
npm run lint
npm run build
```

The checked-in source was tested on the tablet environment with Node.js 24.17.0 and Devvit CLI 0.15.6. ESLint reports two non-blocking React Fast Refresh warnings; there are no lint errors.

## Devvit upload and playtest

```bash
npx devvit login
npx devvit upload
npx devvit install <your-test-subreddit> threadline-daily@0.0.3
```

The app is uploaded privately for playtesting. It has **not** been submitted for public app review or publishing; the hackathon organisers explicitly ask entrants to upload and playtest rather than publish during the event.

## Hackathon submission links

- App listing: https://developers.reddit.com/apps/threadline-daily
- Demo post: https://www.reddit.com/r/threadline_daily_dev/comments/1y7kq1z/threadline_daily_conversation_puzzle/
- Source repository: https://github.com/Global-IDo1/threadline-daily

The demo subreddit is the test installation. Its change from private to public has been requested from Reddit moderation and must be approved before the post can serve as the judges' public demo link.

## Data and privacy

The server stores a Reddit username, daily score/result, consecutive-day streak, and a short-lived server-side start timestamp in the Redis namespace for the subreddit installation. The start timestamp expires after 24 hours and is deleted after a successful submission. Daily attempt/result and streak records expire after 90 days; daily leaderboard keys expire after 35 days. The app does not request email addresses or external profile information. Unauthenticated play remains available, but only signed-in Reddit users can appear on the leaderboard.

## Quality checks

The seven unit tests cover UTC puzzle rotation, daily content cycling, accuracy-first scoring, answer-key privacy, all 30 puzzle mappings, and rejection of malformed or duplicate assignments. The live Reddit playtest verified the 0.0.3 splash-to-game flow, server-timed submission, persisted 3/3 result, and subreddit leaderboard record.

## What is next

The current build contains a 30-scenario authored cycle. Future improvements include a larger scenario bank, more varied conversation settings, difficulty calibration, and further accessibility checks.
