import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail, X } from 'lucide-react'
import { links } from '../links.js'

export default function ContactDialog({ onClose }) {
  const dialog = useRef(null)
  const [message, setMessage] = useState('')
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

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(links.email)
      setMessage('Email address copied.')
    } catch {
      setMessage('Select the email address above to copy it.')
    }
  }

  return <dialog className="contact-dialog" ref={dialog} aria-labelledby="contact-title"
    onCancel={e => { e.preventDefault(); dismiss() }}
    onClick={e => { if (e.target === dialog.current) dismiss() }}>
    <div className="dialog-inner">
      <button className="dialog-close" aria-label="Close contact dialog" onClick={dismiss} autoFocus><X size={22} /></button>
      <Mail size={29} strokeWidth={1.5} aria-hidden="true" />
      <h2 id="contact-title">Talk to the team.</h2>
      <p>Tell us where agent-written code still waits for review in your engineering workflow.</p>
      <a className="email-address" href={'mailto:' + links.email}>{links.email}</a>
      <div className="flex flex-wrap gap-3">
        <a className="button button-primary" href={'mailto:' + links.email + '?subject=Engineering%20workflow%20at%20our%20company'}>Open email draft <ArrowUpRight size={17} /></a>
        <button className="button button-secondary" onClick={copyEmail}>{message.startsWith('Email address copied') ? <Check size={16} /> : <Copy size={16} />} Copy address</button>
      </div>
      <div className="copy-message" role="status">{message}</div>
    </div>
  </dialog>
}
