import './index.css';
import { requestExpandedMode } from '@devvit/web/client';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

function Splash() {
  return (
    <main className="splash-shell">
      <div className="splash-noise" aria-hidden="true" />
      <div className="brand-lockup"><span className="brand-mark">T</span><span>THREADLINE</span><span className="brand-kicker">A DAILY REDDIT PUZZLE</span></div>
      <div className="splash-center">
        <div className="eyebrow"><span className="live-dot" /> THE THREAD IS TANGLED</div>
        <h1>Every reply has<br /><em>a place.</em></h1>
        <p className="splash-copy">Three replies. Three parent comments. One scrambled conversation. Rebuild the thread, then compare your read with the subreddit.</p>
        <div className="splash-stats"><div><strong>03</strong><span>REPLIES</span></div><div><strong>03</strong><span>THREADS</span></div><div><strong>30</strong><span>CURATED THREADS</span></div></div>
        <button className="primary-cta" onClick={(event) => requestExpandedMode(event.nativeEvent, 'game')}>Rebuild today's thread <span aria-hidden="true">↗</span></button>
        <p className="splash-footnote">No speed tricks. No outside knowledge. Context first. Community read after.</p>
      </div>
      <div className="splash-bottom"><span>THREADLINE / 001</span><span>MADE FOR THE COMMENT TREE</span></div>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(<StrictMode><Splash /></StrictMode>);
