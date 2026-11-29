import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import './index.css';
import { StrictMode, useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
function formatTime(seconds) { return `${Math.floor(seconds / 60).toString().padStart(2, '0')}:${(seconds % 60).toString().padStart(2, '0')}`; }
function App() {
    const [puzzle, setPuzzle] = useState(null);
    const [links, setLinks] = useState({});
    const [result, setResult] = useState(null);
    const [leaderboard, setLeaderboard] = useState([]);
    const [elapsed, setElapsed] = useState(0);
    const [startedAt, setStartedAt] = useState(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const startRequest = useRef(null);
    const startClock = () => {
        if (!startRequest.current) {
            startRequest.current = fetch('/api/start', { method: 'POST' })
                .then(async (response) => {
                const data = await response.json();
                if (!response.ok || !Number.isFinite(Number(data.startedAt))) {
                    throw new Error(data.error || 'The timer could not start. Tap a connection again.');
                }
                const serverStart = Number(data.startedAt);
                setStartedAt(serverStart);
                return serverStart;
            })
                .catch((err) => {
                startRequest.current = null;
                throw err;
            });
        }
        return startRequest.current;
    };
    useEffect(() => {
        let active = true;
        Promise.all([fetch('/api/puzzle').then((r) => { if (!r.ok)
                throw new Error('Could not load today\'s puzzle.'); return r.json(); }), fetch('/api/leaderboard').then((r) => r.ok ? r.json() : { entries: [] })])
            .then(([puzzleData, boardData]) => {
            if (!active)
                return;
            setPuzzle(puzzleData.puzzle);
            setLeaderboard(Array.isArray(boardData.entries) ? boardData.entries : []);
            if (puzzleData.previousResult) {
                setResult(puzzleData.previousResult);
                setElapsed(Number(puzzleData.previousResult.elapsedSeconds) || 0);
            }
        })
            .catch((err) => setError(err instanceof Error ? err.message : 'The puzzle could not load.'))
            .finally(() => { if (active)
            setLoading(false); });
        return () => { active = false; };
    }, []);
    useEffect(() => {
        if (startedAt === null || result)
            return;
        const timer = window.setInterval(() => setElapsed(Math.min(900, Math.floor((Date.now() - startedAt) / 1000))), 1000);
        return () => window.clearInterval(timer);
    }, [startedAt, result]);
    const complete = useMemo(() => Boolean(puzzle && puzzle.replies.every((reply) => links[reply.id])), [puzzle, links]);
    const choose = (replyId, parentId) => {
        if (result)
            return;
        if (startedAt === null) {
            void startClock().catch((err) => setError(err instanceof Error ? err.message : 'The timer could not start.'));
        }
        setLinks((current) => {
            const previousParent = current[replyId];
            const alreadyAssignedReply = Object.entries(current).find(([otherReplyId, assignedParent]) => otherReplyId !== replyId && assignedParent === parentId)?.[0];
            const next = { ...current };
            if (alreadyAssignedReply) {
                if (previousParent)
                    next[alreadyAssignedReply] = previousParent;
                else
                    delete next[alreadyAssignedReply];
            }
            next[replyId] = parentId;
            return next;
        });
    };
    async function submit() {
        if (!puzzle || !complete || submitting || result)
            return;
        setSubmitting(true);
        setError('');
        try {
            await startClock();
            const response = await fetch('/api/submit', {
                method: 'POST', headers: { 'content-type': 'application/json' },
                body: JSON.stringify({ puzzleId: puzzle.id, links, startedAt }),
            });
            const data = await response.json();
            if (!response.ok)
                throw new Error(data.error || 'Your result could not be saved.');
            setResult(data);
            setElapsed(Number(data.elapsedSeconds) || 0);
            if (Array.isArray(data.entries))
                setLeaderboard(data.entries);
        }
        catch (err) {
            setError(err instanceof Error ? err.message : 'Submission failed.');
        }
        finally {
            setSubmitting(false);
        }
    }
    if (loading)
        return _jsx("main", { className: "game-shell", children: _jsxs("div", { className: "loading-card", children: [_jsx("span", { className: "spinner" }), _jsx("p", { children: "Untangling today's thread\u2026" })] }) });
    if (!puzzle)
        return _jsx("main", { className: "game-shell", children: _jsxs("div", { className: "loading-card", children: [_jsx("h2", { children: "Threadline couldn't connect." }), _jsx("p", { children: error || 'Reload the post to try again.' }), _jsx("button", { className: "secondary-button", onClick: () => window.location.reload(), children: "Reload" })] }) });
    return (_jsxs("main", { className: "game-shell", children: [_jsxs("header", { className: "game-header", children: [_jsxs("div", { className: "brand-lockup small", children: [_jsx("span", { className: "brand-mark", children: "T" }), _jsx("span", { children: "THREADLINE" })] }), _jsxs("div", { className: "daily-stamp", children: [_jsx("span", { children: "DAILY THREAD" }), _jsx("strong", { children: puzzle.date })] })] }), _jsxs("section", { className: "game-intro", children: [_jsxs("div", { className: "eyebrow", children: [_jsx("span", { className: "category-pill", children: puzzle.category }), _jsx("span", { className: "dot-sep", children: "\u00B7" }), _jsx("span", { children: "3 CONNECTIONS" })] }), _jsx("h1", { children: puzzle.title }), _jsx("p", { children: puzzle.prompt })] }), _jsxs("section", { className: "mission-bar", children: [_jsxs("div", { children: [_jsx("strong", { children: "THE ORIGINAL POST" }), _jsx("span", { children: "Read the context. Then reconnect every reply." })] }), _jsxs("div", { className: "timer-chip", role: "timer", "aria-label": "Elapsed time", children: [_jsx("span", { children: "TIME" }), _jsx("strong", { children: formatTime(elapsed) })] })] }), _jsxs("section", { className: "parents-section", children: [_jsxs("div", { className: "section-heading", children: [_jsx("span", { children: "01 / PARENT COMMENTS" }), _jsx("span", { children: "THE THREAD STARTS HERE" })] }), _jsx("div", { className: "parent-grid", children: puzzle.parents.map((parent) => {
                            const usedBy = puzzle.replies.find((reply) => links[reply.id] === parent.id);
                            const solvedTag = result?.details.find((detail) => detail.parentId === parent.id)?.parentTag;
                            return _jsxs("article", { className: `parent-card ${usedBy ? 'parent-selected' : ''}`, children: [_jsxs("div", { className: "card-meta", children: [_jsx("span", { className: "letter-tag", children: parent.tag }), _jsx("span", { children: parent.handle }), usedBy && !result && _jsx("span", { className: "chosen-mark", children: "LINKED" }), result && solvedTag && _jsx("span", { className: "chosen-mark", children: "ANSWER" })] }), _jsx("p", { children: parent.text }), _jsx("div", { className: "parent-rail", "aria-hidden": "true", children: _jsx("span", {}) })] }, parent.id);
                        }) })] }), _jsxs("section", { className: "replies-section", children: [_jsxs("div", { className: "section-heading", children: [_jsx("span", { children: "02 / SCRAMBLED REPLIES" }), _jsx("span", { children: result ? 'RECONSTRUCTED' : 'CHOOSE A PARENT FOR EACH' })] }), !result && _jsx("p", { className: "instruction-note", children: "Tap A, B or C for each reply. Choosing an occupied parent swaps the two assignments." }), _jsx("div", { className: "reply-list", children: puzzle.replies.map((reply, index) => {
                            const selected = links[reply.id];
                            const detail = result?.details.find((item) => item.replyId === reply.id);
                            const rightParent = puzzle.parents.find((parent) => parent.id === detail?.parentId);
                            return _jsxs("article", { className: `reply-card ${result ? (detail?.correct ? 'reply-correct' : 'reply-incorrect') : ''}`, children: [_jsxs("div", { className: "reply-topline", children: [_jsxs("span", { className: "reply-index", children: ["REPLY / 0", index + 1] }), result && _jsx("span", { className: `result-tag ${detail?.correct ? 'good' : 'miss'}`, children: detail?.correct ? 'CONNECTED' : `SHOULD LINK TO ${detail?.parentTag}` })] }), _jsxs("p", { className: "reply-text", children: ["\u201C", reply.text, "\u201D"] }), !result ? _jsx("div", { className: "choice-row", role: "group", "aria-label": `Choose parent for reply ${index + 1}`, children: puzzle.parents.map((parent) => {
                                            const assignedElsewhere = puzzle.replies.some((other) => other.id !== reply.id && links[other.id] === parent.id);
                                            return _jsxs("button", { type: "button", className: `choice-button ${selected === parent.id ? 'choice-active' : ''} ${assignedElsewhere ? 'choice-swap' : ''}`, onClick: () => choose(reply.id, parent.id), "aria-pressed": selected === parent.id, title: assignedElsewhere ? 'Selecting this parent swaps the other reply to your previous choice' : undefined, children: [_jsx("span", { children: parent.tag }), _jsx("span", { children: parent.handle.replace('u/', '') })] }, parent.id);
                                        }) }) : _jsxs("div", { className: "explanation", children: [_jsx("strong", { children: "CONTEXT CHECK" }), _jsx("span", { children: detail?.explanation }), !detail?.correct && rightParent && _jsxs("small", { children: ["Correct parent: ", rightParent.handle] })] })] }, reply.id);
                        }) })] }), !result ? _jsxs("div", { className: "submit-area", children: [error && _jsx("p", { className: "error-note", role: "alert", children: error }), _jsxs("button", { type: "button", className: "primary-cta full-width", onClick: submit, disabled: !complete || submitting, children: [submitting ? 'Checking the thread…' : complete ? 'Rebuild the thread' : `Connect ${Object.keys(links).length}/3 replies`, " ", _jsx("span", { "aria-hidden": "true", children: "\u2197" })] }), _jsx("p", { className: "microcopy", children: "One submission reveals the answer. Choose carefully." })] }) : _jsxs("section", { className: "result-panel", "aria-live": "polite", children: [_jsxs("div", { className: "result-top", children: [_jsxs("div", { children: [_jsx("span", { className: "eyebrow", children: "TODAY'S THREAD SCORE" }), _jsx("h2", { children: result.correct === result.total ? 'Context restored.' : 'Thread reconstructed.' })] }), _jsxs("div", { className: "score-orb", children: [_jsxs("strong", { children: [result.correct, "/", result.total] }), _jsx("span", { children: "RIGHT" })] })] }), _jsxs("div", { className: "result-stats", children: [_jsxs("div", { children: [_jsx("strong", { children: formatTime(result.elapsedSeconds) }), _jsx("span", { children: "TIME" })] }), _jsxs("div", { children: [_jsx("strong", { children: result.score.toLocaleString() }), _jsx("span", { children: "THREAD SCORE" })] }), _jsxs("div", { children: [_jsx("strong", { children: result.rank ? `#${result.rank}` : '—' }), _jsx("span", { children: "COMMUNITY RANK" })] }), _jsxs("div", { children: [_jsx("strong", { children: result.streak ? `${result.streak}d` : '—' }), _jsx("span", { children: "PLAY STREAK" })] })] }), _jsx("p", { className: "discussion-prompt", children: "The comments are open. Which connection was hardest to spot? Share your reasoning below\u2014no spoilers for anyone still playing." }), _jsx("p", { className: "microcopy", children: result.username ? "Your scored attempt is saved. A new thread arrives at the next UTC day." : "Guest result: your time is shown, but sign in to Reddit to appear on the community leaderboard." })] }), _jsxs("section", { className: "leaderboard-section", children: [_jsxs("div", { className: "section-heading", children: [_jsx("span", { children: "03 / COMMUNITY SIGNAL" }), _jsx("span", { children: "BEST SCORES TODAY" })] }), leaderboard.length ? _jsx("div", { className: "leaderboard-list", children: leaderboard.map((entry) => _jsxs("div", { className: "leaderboard-row", children: [_jsx("span", { className: "rank-number", children: String(entry.place).padStart(2, '0') }), _jsxs("span", { className: "leader-name", children: ["u/", entry.username] }), _jsx("strong", { children: entry.score.toLocaleString() })] }, `${entry.place}-${entry.username}`)) }) : _jsx("p", { className: "empty-board", children: "No scores yet. Be the first to reconnect the thread." }), _jsx("p", { className: "board-note", children: "Scores are stored for this subreddit\u2019s daily puzzle. Accuracy comes first; time breaks ties." })] }), _jsxs("footer", { className: "game-footer", children: [_jsx("span", { children: "THREADLINE / DAILY BUILD" }), _jsx("span", { children: "READ THE REPLY. FIND ITS ROOT." })] })] }));
}
createRoot(document.getElementById('root')).render(_jsx(StrictMode, { children: _jsx(App, {}) }));
