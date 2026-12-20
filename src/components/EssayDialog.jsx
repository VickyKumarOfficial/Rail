import { useEffect, useRef } from 'react'
import { ArrowRight, BookOpen, X } from 'lucide-react'

export default function EssayDialog({ onClose }) {
  const dialog = useRef(null)
  useEffect(() => {
    const node = dialog.current
    node.showModal()
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      node.close()
      document.body.style.overflow = overflow
    }
  }, [])

  function dismiss() {
    dialog.current.close()
    onClose()
  }

  return <dialog className="reading-dialog" ref={dialog} aria-labelledby="note-title"
    onCancel={event => { event.preventDefault(); dismiss() }}
    onClick={event => { if (event.target === dialog.current) dismiss() }}>
    <article className="dialog-inner">
      <button className="dialog-close" aria-label="Close field note" onClick={dismiss} autoFocus><X size={22}/></button>
      <BookOpen size={27} strokeWidth={1.5} aria-hidden="true"/>
      <h2 id="note-title">Which checks belong at merge?</h2>
      <p>A reviewer sees a date formatter change for the third time. The code looks reasonable. The last time it shipped, a customer’s invoice import stopped working.</p>
      <h3>Start with the promise</h3>
      <p>The export promises a UTC calendar date in YYYY-MM-DD format. A good check leaves the agent free to choose an implementation and tests that promise directly.</p>
      <h3>Choose an example that can fail</h3>
      <p>A timestamp near midnight is more informative than one at noon. Give the verifier a date that rolls into the following year when converted to UTC, then compare the output with the expected value.</p>
      <h3>Keep a human decision explicit</h3>
      <p>A format mismatch has a precise answer. Changing the export contract is a product decision. Route that change back to the team before updating the gate.</p>
      <a className="text-link" href="#verifier" onClick={dismiss}>Try the date check <ArrowRight size={16}/></a>
    </article>
  </dialog>
}
