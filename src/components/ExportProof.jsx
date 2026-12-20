import { CircleCheck, CircleX } from 'lucide-react'
import { revisions, runGate } from '../gate.js'

const images = ['invoice-proof-review.webp', 'invoice-proof-cleared.webp']

export default function ExportProof({ version, onSelect }) {
  return <figure className="export-proof" aria-label="Invoice export example">
    <div className="proof-plate" aria-hidden="true">
      {images.map((file, i) => <img key={file} src={import.meta.env.BASE_URL + 'art/' + file}
        alt="" fetchPriority={i === 0 ? 'high' : 'low'} className={version === i ? 'visible-proof' : ''} />)}
    </div>
    <figcaption className="proof-caption">
      <p>Invoice dates must follow <strong>year-month-day</strong> order.</p>
      <fieldset className="proof-revisions">
        <legend className="sr-only">Inspect an invoice revision</legend>
        {revisions.map((revision, i) => {
          const results = runGate(revision)
          const passed = results.every(result => result.passed)
          const Icon = passed ? CircleCheck : CircleX
          return <label key={revision.label}>
            <input className="sr-only" type="radio" name="export-revision" checked={i === version} onChange={() => onSelect(i)} />
            <span className="proof-option">
              <span className="sr-only">{revision.label} revision. </span>
              <span className="proof-status"><Icon size={15} aria-hidden="true" className={passed ? 'proof-passed' : 'proof-held'} />
                {passed ? 'Fix passes' : 'Change blocked'}</span>
              <code>{results[0].actual}</code>
            </span>
          </label>
        })}
      </fieldset>
    </figcaption>
  </figure>
}
