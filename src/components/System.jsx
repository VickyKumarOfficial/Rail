import { Braces, GitMerge, MessageSquare, RotateCw } from 'lucide-react'
import { checkedRevisions } from '../gate.js'

const [initial, corrected] = checkedRevisions
const target = initial.results[0].expected
const stages = [
  { name: 'Context', icon: MessageSquare, action: 'A reviewer spots a risk.', example: '“Our billing importer needs dates in year-month-day order.”' },
  { name: 'Constraints', icon: Braces, action: 'Rail Labs saves a test.', example: `For March 8, 2026, the export must read ${target}.` },
  { name: 'Gate', icon: GitMerge, action: 'The test catches the mistake.', example: `The AI writes ${initial.results[0].actual}. The change is held for correction.` },
  { name: 'Loop', icon: RotateCw, action: 'The fix clears the check.', example: `The revised code writes ${corrected.results[0].actual}. The same test runs on future changes.` },
]

export default function System() {
  return <section id="system" className="section frame system-section" aria-labelledby="system-heading">
    <div className="system-intro">
      <div className="section-kicker"><span/>The system</div>
      <h2 id="system-heading">From one review to a reusable check.</h2>
    </div>
    <ol className="system-steps">
      {stages.map(({ name, icon: Icon, action, example }) =>
        <li key={name}>
          <span className="step-mark" aria-hidden="true"><Icon size={18} strokeWidth={1.7}/></span>
          <div><span className="step-name">{name}</span><h3>{action}</h3><p>{example}</p></div>
        </li>
      )}
    </ol>
  </section>
}
