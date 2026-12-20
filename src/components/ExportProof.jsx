import { CircleCheck, CircleX } from 'lucide-react'
import { revisions, runGate } from '../gate.js'

const plates = [
  { label: 'Original', file: 'invoice-proof-review.webp' },
  { label: 'Corrected', file: 'invoice-proof-cleared.webp' },
]

export default function ExportProof({ version, onSelect }) {
  const checks = runGate(revisions[version])
  const failure = checks.find(check => !check.passed)
  const StatusIcon = failure ? CircleX : CircleCheck

  return <figure className="export-proof" aria-label="Compare two revisions of a sample invoice export">
    <div className="proof-plate" aria-hidden="true">
      {plates.map(({ file }, i) => <img key={file} src={import.meta.env.BASE_URL + 'art/' + file}
        alt="" fetchPriority={i === 0 ? 'high' : 'low'} className={version === i ? 'visible-proof' : ''} />)}
    </div>
    <figcaption className="proof-caption">
      <div className="proof-verdict" role="status" aria-atomic="true">
        <strong><StatusIcon size={17} className={failure ? 'proof-held' : 'proof-passed'} aria-hidden="true" />
          {failure ? 'Merge blocked' : 'Ready to merge'}</strong>
        <p>{failure ? <>Exported <code>{failure.actual}</code>. Expected <code>{failure.expected}</code>.</> : 'Both UTC date checks passed.'}</p>
      </div>
      <fieldset className="proof-revisions">
        <legend className="sr-only">Compare export revisions</legend>
        {plates.map(({ label }, i) => <label key={label}>
          <input className="sr-only" type="radio" name="export-revision" checked={i === version} onChange={() => onSelect(i)} />
          <span>{label}</span>
        </label>)}
      </fieldset>
    </figcaption>
  </figure>
}
