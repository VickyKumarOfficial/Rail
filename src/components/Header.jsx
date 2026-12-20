import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { sections } from '../links.js'
import mark from '../assets/plover.svg'

export function Brand() {
  return <a className="brand" href="#top" aria-label="Plover Labs home"><img src={mark} alt="" />Plover Labs</a>
}

export default function Header({ onContact }) {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  const header = useRef(null)

  useEffect(() => {
    if (!open) return
    function escape(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    function outside(event) {
      if (!header.current?.contains(event.target)) setOpen(false)
    }
    const wide = window.matchMedia('(min-width: 801px)')
    const onResize = () => { if (wide.matches) setOpen(false) }
    wide.addEventListener('change', onResize)
    document.addEventListener('keydown', escape)
    document.addEventListener('pointerdown', outside)
    return () => {
      wide.removeEventListener('change', onResize)
      document.removeEventListener('keydown', escape)
      document.removeEventListener('pointerdown', outside)
    }
  }, [open])

  return <header className="site-header" ref={header} onBlur={e => {
    if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false)
  }}>
    <div className="frame nav-row">
      <Brand />
      <nav aria-label="Primary" className="desktop-nav">
        {sections.map(([label, href]) => <a href={href} key={href}>{label}</a>)}
      </nav>
      <div className="flex items-center gap-3">
        <button className="button nav-contact" onClick={onContact}>Talk to us <ArrowUpRight size={16} /></button>
        <button className="menu-toggle" ref={toggle} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}
          aria-controls="mobile-nav" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </div>
    <nav id="mobile-nav" aria-label="Mobile" hidden={!open}>
      {sections.map(([label, href]) => <a href={href} key={href} onClick={() => setOpen(false)}>{label}<span aria-hidden="true">↘</span></a>)}
    </nav>
  </header>
}
