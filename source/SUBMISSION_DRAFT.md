# Threadline — Devpost description for the community-upgrade release

> **Release status:** The Community Reconstruction build was uploaded privately as Devvit 0.0.4 and installed in `r/threadlinepuzzle` on 29 November 2026. The updated post still needs a fresh visual playthrough and independent player testing before these claims are presented as live demo evidence. The original Devpost entry remains the same formally submitted project.

## Tagline

A daily puzzle about Reddit's superpower: putting the conversation back together — then seeing how the whole subreddit read it.

## Inspiration

Reddit conversations are not flat comment streams. Context lives in the reply tree: who answered whom, which detail they picked up, and how one branch of a discussion unfolded. Threadline turns that structure into a bite-sized daily deduction game. The community layer takes the idea one step further: after solving the thread, players can see how the subreddit reconstructed the same conversation.

## What it does

Thirty original, hand-authored mini-scenarios rotate by UTC date. Each daily challenge contains three parent comments and three detached replies. Players reconnect each reply to the parent it logically answers, then receive a result with explanations, a server-measured time, a streak, and a subreddit-local leaderboard position.

After a signed-in player completes their single ranked attempt, **Community Reconstruction** reveals anonymous subreddit-wide choices for each reply. Players can compare their own reasoning with the distribution, see where the majority landed, and identify the connection that split the community. Tied results are shown as ties; the game does not manufacture a majority.

## What makes it Reddit-native

- The mechanic is built around nested comment context rather than generic trivia.
- The subreddit is part of the result: each installation has its own daily leaderboard and anonymous community reconstruction.
- Players see aggregate choices only after they have submitted, preventing the community distribution from spoiling the puzzle.
- The Reddit comment section remains the natural place to discuss reasoning and compare interpretations.
- UTC rotation, streaks, and daily content give the experience a repeatable return loop.

## How we built it

Threadline uses Reddit Devvit Web, React, TypeScript, Vite, Hono, and Devvit Redis. The server selects a deterministic UTC puzzle, validates one-to-one answer mappings, enforces one ranked attempt per signed-in Reddit account per day, measures ranked time on the server, and stores subreddit-local leaderboard data. The community layer uses atomic Redis counters and sorted-set increments to aggregate each accepted daily attempt without publishing player identities in the community breakdown.

## Challenges

The core design challenge was making a conversation-tree puzzle usable on small touchscreens. Instead of drag-and-drop, each reply offers clear tap targets. The backend keeps answer keys off the public puzzle response, measures ranked time on the server, and uses an atomic daily claim to prevent repeat ranked submissions. The community layer needed to make the subreddit matter without exposing answers before a player finishes or storing usernames in the aggregate vote data.

## Privacy and data

The leaderboard and individual daily attempt are associated with a Reddit username as required for one-attempt enforcement and ranking. The community breakdown stores only aggregate counts and answer-option labels; it does not display or store player usernames in those aggregates. Community totals are scoped to the subreddit installation and expire after 35 days. Guest play is unranked and excluded from the community aggregate.

## Validation

The community-upgrade source passed a clean Node.js 24.18.0 CI run: dependency installation, nine unit tests, TypeScript project check, ESLint, and Vite production build. Tablet validation also passed on Node.js 24.17.0. Devvit CLI confirmed private upload and installation of 0.0.4 in `r/threadlinepuzzle`. A fresh visual playthrough and genuine independent player results still need to be captured before claiming that the community UI has been field-tested.

## Demo

Add a public screen recording under 60 seconds showing the real upgraded app inside Reddit: open the daily post, rebuild the conversation, submit, inspect the explanation/result, and reveal the Community Reconstruction. Do not present mockups or a simulated leaderboard as live gameplay.
