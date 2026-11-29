import './index.css';
import { StrictMode, useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';

type Parent = { id: string; tag: string; handle: string; text: string };
type PublicPuzzle = { slug: string; title: string; category: string; prompt: string; date: string; id: string; parents: Parent[]; replies: Array<{ id: string; text: string }> };
type CommunitySnapshot = {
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
type Result = { date?: string; username?: string | null; streak?: number; correct: number; total: number; elapsedSeconds: number; score: number; rank: number | null; details: Array<{ replyId: string; correct: boolean; parentId: string; parentTag: string; explanation: string }>; entries: Array<{ place: number; username: string; score: number }> };

function formatTime(seconds: number) { return `${Math.floor(seconds / 60).toString().padStart(2, '0')}:${(seconds % 60).toString().padStart(2, '0')}`; }

function App() {
  const [puzzle, setPuzzle] = useState<PublicPuzzle | null>(null);
  const [links, setLinks] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Result | null>(null);
  const [leaderboard, setLeaderboard] = useState<Result['entries']>([]);
  const [community, setCommunity] = useState<CommunitySnapshot | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const startRequest = useRef<Promise<number> | null>(null);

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
        .catch((err: unknown) => {
          startRequest.current = null;
          throw err;
        });
    }
    return startRequest.current;
  };

  useEffect(() => {
    let active = true;
    Promise.all([fetch('/api/puzzle').then((r) => { if (!r.ok) throw new Error('Could not load today\'s puzzle.'); return r.json(); }), fetch('/api/leaderboard').then((r) => r.ok ? r.json() : { entries: [] })])
      .then(([puzzleData, boardData]) => {
        if (!active) return;
        setPuzzle(puzzleData.puzzle as PublicPuzzle);
        setLeaderboard(Array.isArray(boardData.entries) ? boardData.entries : []);
        if (puzzleData.previousResult) {
          setResult(puzzleData.previousResult as Result);
          setElapsed(Number(puzzleData.previousResult.elapsedSeconds) || 0);
        }
      })
      .catch((err: unknown) => setError(err instanceof Error ? err.message : 'The puzzle could not load.'))
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);


  useEffect(() => {
    if (!result?.username) {
      setCommunity(null);
      return;
    }
    let active = true;
    fetch('/api/community')
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Community results are unavailable.');
        return data as CommunitySnapshot;
      })
      .then((data) => { if (active) setCommunity(data); })
      .catch(() => { if (active) setCommunity(null); });
    return () => { active = false; };
  }, [result?.date, result?.username]);

  useEffect(() => {
    if (startedAt === null || result) return;
    const timer = window.setInterval(() => setElapsed(Math.min(900, Math.floor((Date.now() - startedAt) / 1000))), 1000);
    return () => window.clearInterval(timer);
  }, [startedAt, result]);

  const complete = useMemo(() => Boolean(puzzle && puzzle.replies.every((reply) => links[reply.id])), [puzzle, links]);
  const choose = (replyId: string, parentId: string) => {
    if (result) return;
    if (startedAt === null) {
      void startClock().catch((err: unknown) => setError(err instanceof Error ? err.message : 'The timer could not start.'));
    }
    setLinks((current) => {
      const previousParent = current[replyId];
      const alreadyAssignedReply = Object.entries(current).find(
        ([otherReplyId, assignedParent]) => otherReplyId !== replyId && assignedParent === parentId
      )?.[0];
      const next = { ...current };
      if (alreadyAssignedReply) {
        if (previousParent) next[alreadyAssignedReply] = previousParent;
        else delete next[alreadyAssignedReply];
      }
      next[replyId] = parentId;
      return next;
    });
  };

  async function submit() {
    if (!puzzle || !complete || submitting || result) return;
    setSubmitting(true); setError('');
    try {
      await startClock();
      const response = await fetch('/api/submit', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ puzzleId: puzzle.id, links, startedAt }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Your result could not be saved.');
      setResult(data as Result); setElapsed(Number(data.elapsedSeconds) || 0);
      if (Array.isArray(data.entries)) setLeaderboard(data.entries);
    } catch (err) { setError(err instanceof Error ? err.message : 'Submission failed.'); }
    finally { setSubmitting(false); }
  }

  if (loading) return <main className="game-shell"><div className="loading-card"><span className="spinner"/><p>Untangling today's thread…</p></div></main>;
  if (!puzzle) return <main className="game-shell"><div className="loading-card"><h2>Threadline couldn't connect.</h2><p>{error || 'Reload the post to try again.'}</p><button className="secondary-button" onClick={() => window.location.reload()}>Reload</button></div></main>;

  return (
    <main className="game-shell">
      <header className="game-header"><div className="brand-lockup small"><span className="brand-mark">T</span><span>THREADLINE</span></div><div className="daily-stamp"><span>DAILY THREAD</span><strong>{puzzle.date}</strong></div></header>
      <section className="game-intro">
        <div className="eyebrow"><span className="category-pill">{puzzle.category}</span><span className="dot-sep">·</span><span>3 CONNECTIONS</span></div>
        <h1>{puzzle.title}</h1>
        <p>{puzzle.prompt}</p>
      </section>
      <section className="mission-bar"><div><strong>THE ORIGINAL POST</strong><span>Read the context. Then reconnect every reply.</span></div><div className="timer-chip" role="timer" aria-label="Elapsed time"><span>TIME</span><strong>{formatTime(elapsed)}</strong></div></section>
      <section className="parents-section">
        <div className="section-heading"><span>01 / PARENT COMMENTS</span><span>THE THREAD STARTS HERE</span></div>
        <div className="parent-grid">
          {puzzle.parents.map((parent) => {
            const usedBy = puzzle.replies.find((reply) => links[reply.id] === parent.id);
            const solvedTag = result?.details.find((detail) => detail.parentId === parent.id)?.parentTag;
            return <article className={`parent-card ${usedBy ? 'parent-selected' : ''}`} key={parent.id}>
              <div className="card-meta"><span className="letter-tag">{parent.tag}</span><span>{parent.handle}</span>{usedBy && !result && <span className="chosen-mark">LINKED</span>}{result && solvedTag && <span className="chosen-mark">ANSWER</span>}</div>
              <p>{parent.text}</p>
              <div className="parent-rail" aria-hidden="true"><span/></div>
            </article>;
          })}
        </div>
      </section>
      <section className="replies-section">
        <div className="section-heading"><span>02 / SCRAMBLED REPLIES</span><span>{result ? 'RECONSTRUCTED' : 'CHOOSE A PARENT FOR EACH'}</span></div>
        {!result && <p className="instruction-note">Tap A, B or C for each reply. Choosing an occupied parent swaps the two assignments.</p>}
        <div className="reply-list">
          {puzzle.replies.map((reply, index) => {
            const selected = links[reply.id];
            const detail = result?.details.find((item) => item.replyId === reply.id);
            const rightParent = puzzle.parents.find((parent) => parent.id === detail?.parentId);
            return <article className={`reply-card ${result ? (detail?.correct ? 'reply-correct' : 'reply-incorrect') : ''}`} key={reply.id}>
              <div className="reply-topline"><span className="reply-index">REPLY / 0{index + 1}</span>{result && <span className={`result-tag ${detail?.correct ? 'good' : 'miss'}`}>{detail?.correct ? 'CONNECTED' : `SHOULD LINK TO ${detail?.parentTag}`}</span>}</div>
              <p className="reply-text">“{reply.text}”</p>
              {!result ? <div className="choice-row" role="group" aria-label={`Choose parent for reply ${index + 1}`}>
                {puzzle.parents.map((parent) => {
                  const assignedElsewhere = puzzle.replies.some((other) => other.id !== reply.id && links[other.id] === parent.id);
                  return <button type="button" key={parent.id} className={`choice-button ${selected === parent.id ? 'choice-active' : ''} ${assignedElsewhere ? 'choice-swap' : ''}`} onClick={() => choose(reply.id, parent.id)} aria-pressed={selected === parent.id} title={assignedElsewhere ? 'Selecting this parent swaps the other reply to your previous choice' : undefined}>
                    <span>{parent.tag}</span><span>{parent.handle.replace('u/', '')}</span>
                  </button>;
                })}
              </div> : <div className="explanation"><strong>CONTEXT CHECK</strong><span>{detail?.explanation}</span>{!detail?.correct && rightParent && <small>Correct parent: {rightParent.handle}</small>}</div>}
            </article>;
          })}
        </div>
      </section>
      {!result ? <div className="submit-area">
        {error && <p className="error-note" role="alert">{error}</p>}
        <button type="button" className="primary-cta full-width" onClick={submit} disabled={!complete || submitting}>{submitting ? 'Checking the thread…' : complete ? 'Rebuild the thread' : `Connect ${Object.keys(links).length}/3 replies`} <span aria-hidden="true">↗</span></button>
        <p className="microcopy">One submission reveals the answer. Choose carefully.</p>
      </div> : <section className="result-panel" aria-live="polite">
        <div className="result-top"><div><span className="eyebrow">TODAY'S THREAD SCORE</span><h2>{result.correct === result.total ? 'Context restored.' : 'Thread reconstructed.'}</h2></div><div className="score-orb"><strong>{result.correct}/{result.total}</strong><span>RIGHT</span></div></div>
        <div className="result-stats"><div><strong>{formatTime(result.elapsedSeconds)}</strong><span>TIME</span></div><div><strong>{result.score.toLocaleString()}</strong><span>THREAD SCORE</span></div><div><strong>{result.rank ? `#${result.rank}` : '—'}</strong><span>COMMUNITY RANK</span></div><div><strong>{result.streak ? `${result.streak}d` : '—'}</strong><span>PLAY STREAK</span></div></div>
        <p className="discussion-prompt">The comments are open. Which connection was hardest to spot? Share your reasoning below—no spoilers for anyone still playing.</p>
        <p className="microcopy">{result.username ? "Your scored attempt is saved. A new thread arrives at the next UTC day." : "Guest result: your time is shown, but sign in to Reddit to appear on the community leaderboard."}</p>
      </section>}

      {result && result.username && <section className="community-section" aria-live="polite">
        <div className="section-heading"><span>04 / THE SUBREDDIT'S THREAD</span><span>COMMUNITY RECONSTRUCTION</span></div>
        {community ? <>
          <div className="community-summary">
            <div><strong>{community.players}</strong><span>RANKED PLAYERS</span></div>
            <div><strong>{community.meanCorrect.toFixed(1)}/3</strong><span>AVERAGE CORRECT</span></div>
            <div><strong>{community.accuracyPercent}%</strong><span>COMMUNITY ACCURACY</span></div>
            <div><strong>{community.consensusCorrect}/3</strong><span>MAJORITY CONNECTIONS RIGHT</span></div>
          </div>
          <p className="community-note">One scored attempt per Reddit account today. These totals are anonymous and include your own choices.</p>
          <div className="community-votes">
            {community.rows.map((row) => <article className="community-vote-row" key={row.replyId}>
              <div className="community-vote-heading">
                <strong>REPLY / 0{row.position}</strong>
                <span>{row.responses} {row.responses === 1 ? 'choice' : 'choices'}</span>
              </div>
              {row.distribution.map((option) => <div className="community-option" key={option.parentTag}>
                <span className="community-option-tag">{option.parentTag}</span>
                <div className="community-track" role="progressbar" aria-label={`Parent ${option.parentTag} share for reply ${row.position}`} aria-valuenow={option.percent} aria-valuemin={0} aria-valuemax={100}>
                  <span style={{ width: `${option.percent}%` }} />
                </div>
                <strong>{option.percent}%</strong>
                <small>{option.votes}</small>
              </div>)}
              <p className="community-verdict">{row.tied ? 'No majority yet — the community is split.' : row.leaderTag ? `Parent ${row.leaderTag} leads this connection.` : 'Waiting for more player choices.'}</p>
            </article>)}
          </div>
        </> : <p className="empty-board">The anonymous community breakdown is not available right now. Your individual result is saved.</p>}
      </section>}
      <section className="leaderboard-section">
        <div className="section-heading"><span>03 / COMMUNITY SIGNAL</span><span>BEST SCORES TODAY</span></div>
        {leaderboard.length ? <div className="leaderboard-list">{leaderboard.map((entry) => <div className="leaderboard-row" key={`${entry.place}-${entry.username}`}><span className="rank-number">{String(entry.place).padStart(2, '0')}</span><span className="leader-name">u/{entry.username}</span><strong>{entry.score.toLocaleString()}</strong></div>)}</div> : <p className="empty-board">No scores yet. Be the first to reconnect the thread.</p>}
        <p className="board-note">Scores are stored for this subreddit’s daily puzzle. Accuracy comes first; time breaks ties.</p>
      </section>
      <footer className="game-footer"><span>THREADLINE / DAILY BUILD</span><span>READ THE REPLY. FIND ITS ROOT.</span></footer>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
