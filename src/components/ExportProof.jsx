import { checkedRevisions } from '../gate.js'

const photos = ['invoice-proof-review.webp', 'invoice-proof-cleared.webp']

export default function ExportProof() {
  return <figure className="export-proof" aria-label="Date printed on each invoice">
    <div className="proof-pair">
      {checkedRevisions.map(({label, results, passed}, i) => {
        return <figure className="proof-item" key={label}>
          <div className="proof-plate">
            <img src={import.meta.env.BASE_URL + 'art/' + photos[i]} width="1536" height="1200" loading="lazy"
              alt={passed ? 'The corrected date under the loupe matches the invoice rule.' : 'The loupe reveals the original date, marked in red.'} />
          </div>
          <figcaption className="proof-outcome">
            <span>{passed ? 'After the fix' : 'AI’s first change'}</span>
            <code>{results[0].actual}</code>
          </figcaption>
        </figure>
      })}
    </div>
  </figure>
}
