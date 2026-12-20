import { CircleCheck, CircleX, MessageSquare } from 'lucide-react'
import { checkedRevisions } from '../gate.js'

const photos = ['invoice-proof-review.webp', 'invoice-proof-cleared.webp']

export default function ExportProof() {
  return <figure className="export-proof" aria-labelledby="invoice-rule">
    <figcaption className="proof-rule">
      <span><MessageSquare size={15} aria-hidden="true"/>Example code review</span>
      <p id="invoice-rule">“Write invoice dates as year-month-day.”</p>
    </figcaption>
    <div className="proof-pair">
      {checkedRevisions.map(({label, results, passed}, i) => {
        const Icon = passed ? CircleCheck : CircleX
        return <figure className="proof-item" key={label}>
          <div className="proof-plate">
            <img src={import.meta.env.BASE_URL + 'art/' + photos[i]} width="1536" height="1200" fetchPriority={i === 0 ? 'high' : 'auto'}
              alt={passed ? 'The corrected date under the loupe matches the invoice rule.' : 'The loupe reveals the original date, marked in red.'} />
          </div>
          <figcaption className="proof-outcome">
            <span>{passed ? 'After the fix' : 'AI’s first change'}</span>
            <code>{results[0].actual}</code>
            <strong className={passed ? 'proof-passed' : 'proof-held'}><Icon size={15} aria-hidden="true"/>
              {passed ? 'Ready to merge' : 'Merge blocked'}</strong>
          </figcaption>
        </figure>
      })}
    </div>
  </figure>
}
