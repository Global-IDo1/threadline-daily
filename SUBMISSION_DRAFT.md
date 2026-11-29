# Threadline — Devpost description for release 0.0.4

## Tagline
A daily puzzle about Reddit's superpower: putting the conversation back together — then seeing how the whole subreddit read it.

## Inspiration
Reddit conversations are not flat comment streams. Context lives in the reply tree: who answered whom, which detail they picked up, and how one branch of a discussion unfolded. Threadline turns that structure into a bite-sized daily deduction game. The community layer takes the idea one step further: after solving the thread, players can see how the subreddit reconstructed the same conversation.

## What it does
Thirty original, hand-authored mini-scenarios rotate by UTC date. Each daily challenge contains three parent comments and three detached replies. Players reconnect each reply to the parent it logically answers, then receive explanations, a server-measured time, a streak and a subreddit-local leaderboard position.

New in 0.0.4, **Community Reconstruction** reveals anonymous subreddit-wide parent choices for each reply after a signed-in player completes their ranked attempt. Players compare their reasoning with the distribution, see where the majority landed, and identify the connection that split the community. Ties are shown as ties; the game does not manufacture a majority.

## What makes it Reddit-native
- The mechanic is built around nested comment context rather than generic trivia.
- Each subreddit installation has its own daily leaderboard and anonymous community reconstruction.
- Community choices are revealed only after a player's own submission, preventing answer spoilers.
- The Reddit comment section is the natural place to discuss different interpretations.
- UTC rotation, streaks, and daily content create a repeatable return loop.

## How we built it
Threadline uses Reddit Devvit Web, React, TypeScript, Vite, Hono, and Devvit Redis. The server selects a deterministic UTC puzzle, validates one-to-one mappings, enforces one ranked attempt per signed-in Reddit account per day, measures ranked time on the server, and stores subreddit-local leaderboard data. The community layer uses Redis counters and sorted-set increments to aggregate accepted attempts without exposing player identities in the community breakdown.

## Challenges
The core design challenge was making a conversation-tree puzzle usable on small touchscreens. Instead of drag-and-drop, each reply offers clear tap targets. The backend keeps answer keys off the public puzzle response, measures ranked time on the server, and uses an atomic daily claim to prevent repeat ranked submissions. The community layer makes the subreddit matter without exposing answers before a player finishes or storing usernames in aggregate vote data.

## Privacy
The leaderboard and individual daily attempt are associated with a Reddit username for daily attempt enforcement and ranking. Community Reconstruction stores aggregate counts and parent-option labels only; it does not store usernames in those aggregate records. Aggregates are scoped to the subreddit installation and expire after 35 days. Guest play is unranked and excluded from the aggregate.

## Validation
The 0.0.4 source passed CI on Node.js 24.18.0: dependency installation, 9 unit tests, TypeScript, ESLint, and production build. On the tablet, 9 unit tests, TypeScript, lint with zero errors, and Vite build also passed. Devvit CLI confirmed that 0.0.4 was uploaded and installed in the public test subreddit. A fresh visual playthrough of the updated post and independent player testing remain to be added as evidence.

## Demo
A sub-60-second recording should show the actual upgraded game inside Reddit: open the daily post, rebuild the conversation, submit, inspect the explanations, and reveal Community Reconstruction. Do not use a mockup or simulated leaderboard as a substitute for live gameplay.
