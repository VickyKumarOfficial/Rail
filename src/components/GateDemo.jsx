import { Check, CircleCheck, CircleX, GitPullRequest, X } from 'lucide-react'
import { revisions, runGate } from '../gate.js'

export default function GateDemo({ version, onSelect }) {
  const revision = revisions[version]
  const results = runGate(revision)
  const passedCount = results.filter(result => result.passed).length
  const passed = passedCount === results.length
  const Status = passed ? CircleCheck : CircleX

  return <section className="demo-section" id="verifier" aria-labelledby="demo-heading">
    <div className="frame demo-layout">
      <div className="demo-intro">
        <div className="section-kicker"><span/>Working example</div>
        <h2 id="demo-heading">Inside the<br/>date check.</h2>
        <p>Each export must match its expected date, even when converting to UTC moves an invoice into the next year.</p>
      </div>
      <div className="terminal">
        <div className="terminal-header">
          <div className="flex items-center gap-2"><GitPullRequest size={16} aria-hidden="true"/>Invoice export</div>
          <div className="switcher" role="group" aria-label="Code revision">
            {revisions.map(({label}, i) => <button key={label} type="button" aria-pressed={i === version} onClick={() => onSelect(i)}>{label}</button>)}
          </div>
        </div>
        <div className="terminal-body">
          <table className="check-table">
            <caption className="sr-only">Date checks for the {revision.label.toLowerCase()} revision</caption>
            <thead><tr><th scope="col">Expected date</th><th scope="col">Exported date</th></tr></thead>
            <tbody>{results.map(result => {
              const Icon = result.passed ? Check : X
              return <tr key={result.timestamp}>
                <td>{result.expected}</td>
                <td><span className={result.passed ? 'check-pass' : 'check-fail'}><Icon size={14} aria-hidden="true"/>{result.actual}<span className="sr-only">{result.passed ? ', passed' : ', failed'}</span></span></td>
              </tr>
            })}</tbody>
          </table>
          <p className={'check-decision ' + (passed ? 'check-pass' : 'check-fail')} role="status" aria-atomic="true">
            <Status size={16} aria-hidden="true"/>{passedCount} of {results.length} dates passed. {passed ? 'Ready to merge.' : 'Merge blocked.'}
          </p>
          <details className="check-source">
            <summary>View formatting code</summary>
            <pre><code><span className="syntax-keyword">function</span> <span className="syntax-name">formatInvoiceDate</span>(date) {'{'}{'\n  '}{revision.code}{'\n}'}</code></pre>
          </details>
        </div>
      </div>
    </div>
  </section>
}
