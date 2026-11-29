# Threadline — build and submission status

## Competition
- Reddit's Game of the Day Hackathon 2026.
- Submission deadline: 8 December 2026, 6:00 PM Pacific (9 December 2026, 7:30 AM IST).
- Current targets: game awards / $1,000 Honorable Mentions and the separate $200 Most Valuable Feedback award.
- The official page says not to submit for public app review during the hackathon. Upload/playtest the app privately; the test subreddit/post must be accessible to judges (public subreddit under 200 members, or add the Devvit admin-join bot to a private test subreddit).

## Product
- Threadline is an original Reddit-native daily conversation reconstruction puzzle.
- Thirty hand-authored scenarios rotate by UTC date.
- Each puzzle has three parent comments and three detached replies. Players rebuild the one-to-one conversation mapping using tap-first controls.
- Includes explanation reveal, server-measured timing, one attempt per signed-in Reddit user per day, and a subreddit-local daily leaderboard.
- A stable custom post advances automatically at UTC midnight; older permalinks still show the current daily puzzle. Attempts and leaderboard entries are shared per subreddit/date.
- No paid API, external database, analytics service, or third-party runtime is required.

## Local source status
- Source package: `/mnt/data/threadline-devvit/` (portable archives: `/mnt/data/threadline-devvit-latest.zip` and `/mnt/data/threadline-devvit-latest.tar.gz`).
- Source archive from the first draft was transferred to the tablet and passed `tar -tzf` integrity verification.
- Subsequent improvements (30 puzzles, stable-post daily rotation, server-side clock, Redis transaction, daily streak, guest timing, accessibility corrections, and a guest result timer fix) are in the latest local source but have not yet been transferred back to the tablet.
- Offline validation on 28 November: all 7 pure game/content tests pass under Node 22 using TypeScript transpilation; all 10 TS/TSX modules pass syntax transpilation. This is not a substitute for the full project type-check. A concrete bug was fixed so guest elapsed time is sent to the server for the unranked result card. The deploy script now runs unit tests, type-check, lint and production build before `devvit upload`; the public-publish script was removed to avoid accidentally publishing during the event.
- Full dependency installation, semantic project type-check, lint, production build, `devvit upload`, and live playtest remain unverified because package installation stalled on npm metadata and the tablet's remote agent stopped responding.
- Current GitHub repository: `https://github.com/Global-IDo1/threadline-daily`.
- The repository currently contains six temporary base64 transfer segments; replace these with the actual source files before linking it in the Devpost entry.

## Environment and remote control
- Samsung SM-T225 / Termux, Node v24.17.0, npm 11.17.0, Git 2.54.0, about 2.7 GB RAM and 10 GB free storage at last inspection.
- Reddit's current quickstart specifies Node 24.18.0+. Termux package was at 24.17.0 at last inspection; this needs rechecking.
- Remote Commander and the local Chrome DevTools tunnel were restored once; Chrome control worked.
- `npm install --no-audit --no-fund` was started in `$HOME/ai-automation/projects/threadline`, PID 6819. It remained stuck while fetching package metadata; no `node_modules` directory had appeared at the last check.
- Subsequent Remote Commander calls timed out with no device response, although the dashboard continued to show the device as online. Resume by reopening the Remote Commander agent/Termux on the tablet and confirming the device responds before retrying commands.

## Devpost / Reddit account
- Devpost sign-in succeeded in the tablet's browser. The user now reports Reddit and Devpost have both been installed and logged in on the tablet.
- The Devpost hackathon registration form was opened at browser tab 1171, but registration is not complete.
- Required registration fields not yet confirmed: exact legal last name and Reddit username. Do not invent either. The registration form also requires the entrant to acknowledge the eligibility requirements and Official Rules.
- Reddit's web home loaded but no logged-in username was visible in the inspected page.

## Still required before a valid entry
1. Confirm the exact legal last name and Reddit username; the entrant must review and acknowledge the eligibility requirements and Official Rules to finish registration.
2. Restore responsive Remote Commander access.
3. Transfer the latest source into the tablet and install npm dependencies.
4. Run `npm run test:unit`, `npm run test:types`, `npm run lint`, and `npm run build`; fix every failure.
5. Run `npx devvit login`, `npm run dev`, and test the game in Reddit.
6. Upload privately with `devvit upload`; do not run `devvit publish` / `npm run launch`.
7. Install/playtest on an accessible public test subreddit with fewer than 200 members, create the demo post, and capture the post/app URLs.
8. Complete the actual Devpost submission and the optional developer feedback form with accurate, actionable observations from the real build process.
