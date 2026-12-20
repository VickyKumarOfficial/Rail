import { Check, GitPullRequest, MessageSquareText, X } from 'lucide-react'
import { checkedRevisions } from '../gate.js'

export default function ReviewExample() {
  return <figure className="review-scene" aria-labelledby="review-rule">
    <figcaption className="review-comment">
      <span><MessageSquareText size={18} aria-hidden="true"/>Example review comment</span>
      <blockquote id="review-rule">“Write invoice dates as <span className="whitespace-nowrap">year-month-day.”</span></blockquote>
    </figcaption>
    <div className="review-connector" aria-hidden="true"/>
    <div className="review-sheet">
      <h2><GitPullRequest size={18} aria-hidden="true"/>Invoice date check</h2>
      <dl>{checkedRevisions.map(({ label, results, passed }) => {
        const Status = passed ? Check : X
        return <div className="review-row" key={label}>
          <dt>{passed ? 'After the fix' : 'First AI change'}</dt>
          <dd><code>{results[0].actual}</code><span className={passed ? 'review-pass' : 'review-block'}>
            <Status size={14} aria-hidden="true"/>{passed ? 'Ready to merge' : 'Merge blocked'}
          </span></dd>
        </div>
      })}</dl>
    </div>
  </figure>
}
