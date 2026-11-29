# Threadline — Daily Thread Reconstruction

**A daily Reddit-native puzzle about the thing Reddit does better than anywhere else: threaded conversation.** Three replies have been detached from their parent comments. Players reconnect each reply to the correct parent using context clues, then compare their result with the subreddit leaderboard.

## Why this belongs on Reddit

- The core mechanic is built around nested comments, not a generic trivia format.
- Players reconstruct a conversation tree and are invited to discuss their reasoning in the post comments without spoiling the answer.
- Thirty original, hand-authored scenarios rotate automatically at UTC midnight, providing more than four weeks of daily content before the first repeat. A stable Reddit post serves the current puzzle even when opened from an older permalink; any post for the app shows the same daily puzzle, attempt state, streak, and subreddit leaderboard.
- Each subreddit installation gets its own daily leaderboard, consecutive-day streak, and anonymous Community Reconstruction. After a signed-in player finishes their ranked attempt, they can see the subreddit’s aggregate parent choices for each reply, average score, accuracy, and majority consensus. The score remains accuracy-first, with server-measured completion time used only as a tie-breaker. Guest play remains available, but guests are not ranked.
- The interface is tap-first and designed for the Reddit mobile webview; it does not depend on dragging cards or hovering.

## How to play

1. Read the original post prompt and three parent comments.
2. For each scrambled reply, choose the parent comment it responds to.
3. Each parent can be matched once.
4. Submit once to reveal the correct thread and explanations.
5. Compare your score with the subreddit leaderboard. After a ranked attempt, inspect the anonymous Community Reconstruction to see where the subreddit agreed or split, then discuss your reasoning in the Reddit comments.


## Community Reconstruction

The game now turns individual play into a shared subreddit result:

- Each signed-in Reddit account can contribute one ranked attempt per UTC day, enforced by the existing atomic Redis attempt claim.
- A successful ranked attempt adds one anonymous vote for each of the three reply-to-parent choices, plus the player count and total correct connections.
- The result view shows the distribution of parent choices, where the community majority landed, average correct connections, and overall accuracy.
- Ties are displayed as a split rather than being presented as a majority. Guests can play, but their attempts are not included in the shared statistics.
- The `/api/community` endpoint requires both Reddit sign-in and a completed daily attempt. The shared answer distribution is therefore not exposed before a player has submitted.
- Community aggregates contain counts and parent labels, not usernames. They are stored in the Redis namespace for that subreddit and expire after 35 days; they are not combined into a global leaderboard.
- Aggregation begins with ranked submissions made after the upgraded version is installed. Previous attempts from version 0.0.3 are not retroactively added.

This mechanic uses Redis `incrBy` and sorted-set `zIncrBy` operations, with the one-attempt claim as the deduplication guard. It does not create votes, comments, or engagement on behalf of players.

## Stack

- Reddit Devvit Web
- React + TypeScript + Vite
- Hono server routes
- Devvit Redis sorted sets and transactions for subreddit-local daily scores and one-attempt enforcement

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

## Requirements

- Node.js 24.18.0 or newer (per current Reddit App Quickstart)
- npm
- A Reddit account connected to the Reddit Developer Platform
- A subreddit where you can install and playtest the app

## Setup and playtest

```bash
npm install
npx devvit login
npm run deploy
npm run playtest
```

The app creates its initial custom post when installed. That single post automatically advances to the next UTC puzzle each day; moderators can use the subreddit menu action to recreate the post if it is removed. The deploy script runs the unit suite, TypeScript project check, lint, production build, and then `devvit upload` (private playtest upload only). The playtest command provisions a development subreddit and a test post. Open the URL printed by the CLI and launch the interactive post. Install the app in a public test subreddit with fewer than 200 members for hackathon judging, then provide a public post running the game.

## Hackathon submission notes

- Upload the app for playtesting; **do not submit it for public app review/publishing during this hackathon**. The organisers state that an uploaded private app is sufficient.
- Devpost submission needs the unique app listing URL and the public Reddit demo post URL.
- Include this README with the app and provide a short (<1 minute) demo video if possible.
- The game is new and has not been submitted to any prior Reddit hackathon.

## Data and privacy

The server stores a Reddit username, daily score/result, a consecutive-day play streak, and a short-lived server-side start timestamp in the Redis namespace for the subreddit installation. The start timestamp expires after 24 hours and is deleted after a successful submission. Daily result/attempt records and streak records expire after 90 days; each daily leaderboard expires after 35 days. The app does not request email addresses, profile details, or data from external services. Unauthenticated play remains possible, but only signed-in Reddit users can appear on the leaderboard.

## Quality checks

The nine unit tests cover UTC-midnight rotation, the 30-day content cycle, accuracy-first scoring, answer-key privacy, all 30 puzzle mappings, rejection of malformed or duplicate assignments, community aggregation, honest tie handling, and the empty-community case. A clean CI run on Node.js 24.18.0 passed dependency installation, unit tests, TypeScript, ESLint, and Vite production build. The tablet also passed all nine tests, TypeScript, lint (zero errors; two non-blocking Fast Refresh warnings), and Vite build on Node.js 24.17.0. Devvit CLI 0.15.6 confirmed that version 0.0.4 was uploaded and installed in `r/threadlinepuzzle`. A fresh visual playthrough of 0.0.4 remains unverified.
