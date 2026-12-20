import { Check, FileCode2, X } from 'lucide-react'
import { checkedRevisions, fixtures } from '../gate.js'

export default function GateDemo() {
  return <section className="demo-section" id="verifier" aria-labelledby="demo-heading">
    <div className="frame demo-layout">
      <div className="demo-intro">
        <div className="section-kicker"><span/>Working example</div>
        <h2 id="demo-heading">Inside the<br/>date check.</h2>
        <p>The check runs both versions against the same invoices. The second date crosses into a new year in UTC.</p>
      </div>
      <div className="terminal">
        <div className="terminal-header"><FileCode2 size={16} aria-hidden="true"/>Invoice export</div>
        <div className="terminal-body">
          <table className="check-table">
            <caption className="sr-only">Expected invoice dates and the actual outputs from both revisions</caption>
            <thead><tr><th scope="col">Expected</th>{checkedRevisions.map(r => <th scope="col" key={r.label}>{r.label}</th>)}</tr></thead>
            <tbody>{fixtures.map(({ timestamp, expected }, i) =>
              <tr key={timestamp}><th scope="row">{expected}</th>
                {checkedRevisions.map(revision => {
                  const result = revision.results[i]
                  const Icon = result.passed ? Check : X
                  return <td key={revision.label}><span className={result.passed ? 'check-pass' : 'check-fail'}>
                    <Icon size={13} aria-hidden="true"/>{result.actual}<span className="sr-only">{result.passed ? ', passed' : ', failed'}</span>
                  </span></td>
                })}
              </tr>
            )}</tbody>
            <tfoot><tr><th scope="row">Passed</th>{checkedRevisions.map(r =>
              <td key={r.label} className={r.passed ? 'check-pass' : 'check-fail'}>{r.passedCount} of {r.results.length}</td>
            )}</tr></tfoot>
          </table>
          <div className="code-revisions">
            {checkedRevisions.map(({label, code}) => <div key={label}>
              <h3>{label} code</h3><pre><code>{code}</code></pre>
            </div>)}
          </div>
        </div>
      </div>
    </div>
  </section>
}
