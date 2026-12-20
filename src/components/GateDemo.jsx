import { useState } from 'react'
import { Check, CircleCheck, CircleX, Code2, GitPullRequest, Play, X } from 'lucide-react'
import { revisions, runGate } from '../gate.js'

export default function GateDemo() {
  const [version, setVersion] = useState(0)
  const [results, setResults] = useState(null)
  const passed = results?.every(result => result.passed)
  function pickRevision(i) {
    setVersion(i)
    setResults(null)
  }

  return <section className="demo-section" id="verifier">
    <div className="frame demo-layout">
      <div className="demo-intro">
        <div className="section-kicker"><span/>Interactive example</div>
        <h2>Put a merge gate<br/>to the test.</h2>
        <p>An agent changes how invoice dates are written. Run the check, then try the revised code to see which change can ship.</p>
      </div>
      <div className="terminal">
        <div className="terminal-header"><div className="flex items-center gap-2"><GitPullRequest size={16}/>Invoice export</div><span>Sample pull request</span></div>
        <div className="terminal-body">
          <div className="switcher" role="group" aria-label="Code revision">
            {revisions.map(({label}, i) => <button key={label} aria-pressed={i === version} onClick={() => pickRevision(i)}>{label}</button>)}
          </div>
          <div className="filename"><Code2 size={15}/>formatInvoiceDate.js</div>
          <pre><code><span className="syntax-keyword">function</span> <span className="syntax-name">formatInvoiceDate</span>(date) {'{'}{'\n  '}{revisions[version].code}{'\n}'}</code></pre>
          <div className="run-line">
            <button className="run-button" onClick={() => setResults(runGate(revisions[version]))}><Play size={13} fill="currentColor"/>Run check</button>
            <span>UTC date format</span>
          </div>
          <div className={'run-result ' + (results ? (passed ? 'pass' : 'fail') : '')} aria-live="polite" aria-atomic="true">
            {results ? <>
              <strong>{passed ? <CircleCheck size={16}/> : <CircleX size={16}/>} {passed ? 'Gate passed' : 'Merge blocked'}</strong>
              <ul>{results.map(r => <li key={r.timestamp}>{r.passed ? <Check size={13}/> : <X size={13}/>}<span>Expected {r.expected} · Got {r.actual}</span></li>)}</ul>
            </> : <p>Ready to check two sample dates.</p>}
          </div>
        </div>
      </div>
    </div>
  </section>
}
