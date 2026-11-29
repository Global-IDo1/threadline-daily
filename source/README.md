# Threadline — Daily Thread Reconstruction

**A daily Reddit-native puzzle about the thing Reddit does better than anywhere else: threaded conversation.** Three replies have been detached from their parent comments. Players reconnect each reply to the correct parent using context clues, then compare their result with the subreddit leaderboard.

## Why this belongs on Reddit

- The core mechanic is built around nested comments, not a generic trivia format.
- Players reconstruct a conversation tree and are invited to discuss their reasoning in the post comments without spoiling the answer.
- Thirty original, hand-authored scenarios rotate automatically at UTC midnight, providing more than four weeks of daily content before the first repeat. A stable Reddit post serves the current puzzle even when opened from an older permalink; any post for the app shows the same daily puzzle, attempt state, streak, and subreddit leaderboard.
- The subreddit gets its own daily leaderboard and a consecutive-day play streak; the score is accuracy-first, with server-measured completion time used only as a tie-breaker. Guest play remains available, but guests are not ranked.
- The interface is tap-first and designed for the Reddit mobile webview; it does not depend on dragging cards or hovering.

## How to play

1. Read the original post prompt and three parent comments.
2. For each scrambled reply, choose the parent comment it responds to.
3. Each parent can be matched once.
4. Submit once to reveal the correct thread and explanations.
5. Compare your best score with the community leaderboard and discuss the puzzle in the Reddit comments.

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

The seven unit tests cover UTC-midnight rotation, the 30-day content cycle, accuracy-first scoring, answer-key privacy, all 30 puzzle mappings, and rejection of malformed or duplicate assignments. The deploy script runs unit tests, TypeScript checks, lint, and the production build before uploading the private test version. The live Devvit playtest is still required to verify Reddit authentication, custom-post creation, and Redis transaction behavior in the target subreddit.
