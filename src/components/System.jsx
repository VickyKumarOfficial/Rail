import { useEffect, useRef, useState } from 'react'
import { ArrowDown, Braces, ChevronRight, FileCode2, GitMerge, Layers, RotateCw, ScanLine } from 'lucide-react'

const stages = [
  {
    name: 'Context', icon: Layers, summary: 'Find the rule in past reviews.',
    description: 'Here, a reviewer flagged dates that changed with the computer’s settings.',
    source: 'Example review comment', example: '“Write invoice dates as year-month-day.”',
    output: 'Team rule', detail: 'Every invoice uses the same date format.',
  },
  {
    name: 'Constraints', icon: Braces, summary: 'Turn the rule into a test.',
    description: 'Give the check a known input and the exact output the team expects.',
    source: 'Sample invoice date', example: 'March 8, 2026',
    output: 'Expected export', detail: '2026-03-08',
  },
  {
    name: 'Gate', icon: ScanLine, summary: 'Block a change that fails.',
    description: 'The check compares what the code writes with the expected value.',
    source: 'Agent’s first export', example: '3/8/2026',
    output: 'Change blocked', detail: 'The export must read 2026-03-08.',
  },
  {
    name: 'Loop', icon: RotateCw, summary: 'Check the next change, too.',
    description: 'Once the fix passes, the same test protects future invoice exports.',
    source: 'Corrected export', example: '2026-03-08',
    output: 'Ready to merge', detail: 'Keep the date check for the next change.',
  },
]

export default function System() {
  const [index, select] = useState(0)
  const [interaction, setInteraction] = useState(null)
  const list = useRef(null)
  const pointerType = useRef(null)
  const current = stages[index]

  function showStage(i, input) {
    select(i)
    setInteraction(input)
  }

  // A shrinking row can move a boundary under a stationary cursor. Only
  // actual pointer movement should change the user's hover selection.
  useEffect(() => {
    if (interaction !== 'hover') return
    function moveOutside(event) {
      if (event.pointerType === 'mouse' && !list.current?.contains(event.target)) setInteraction(null)
    }
    function exitWindow(event) {
      if (!event.relatedTarget) setInteraction(null)
    }
    function dismiss() { setInteraction(null) }
    document.addEventListener('pointermove', moveOutside, { passive: true })
    document.addEventListener('pointerout', exitWindow)
    window.addEventListener('blur', dismiss)
    window.addEventListener('wheel', dismiss, { passive: true })
    return () => {
      document.removeEventListener('pointermove', moveOutside)
      document.removeEventListener('pointerout', exitWindow)
      window.removeEventListener('blur', dismiss)
      window.removeEventListener('wheel', dismiss)
    }
  }, [interaction])

  function activateStage(event, i) {
    if (event.detail > 0 && pointerType.current === 'mouse') {
      showStage(i, 'hover')
      return
    }
    select(i)
    setInteraction(i === index && interaction ? null : 'disclosure')
  }

  return <section id="system" className="section frame">
    <div className="section-kicker"><span />The system</div>
    <div className="section-intro">
      <h2>From one review to<br className="desktop-break" /> a reusable check.</h2>
    </div>
    <div className="system-grid">
      <div ref={list} className="stage-list" role="group" aria-label="Explore system stages"
        onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setInteraction(null) }}
        onKeyDown={event => { if (event.key === 'Escape') setInteraction(null) }}>
        {stages.map(({ name, icon: Icon, summary, description }, i) => {
          const open = interaction !== null && i === index
          return <button key={name} className="stage-button" aria-controls={`stage-description-${i} stage-preview`} aria-expanded={open}
            onPointerMove={event => { if (event.pointerType === 'mouse' && (!open || interaction !== 'hover')) showStage(i, 'hover') }}
            onPointerDown={event => { pointerType.current = event.pointerType }}
            onFocus={event => { if (event.currentTarget.matches(':focus-visible')) showStage(i, 'disclosure') }}
            onClick={event => activateStage(event, i)}>
            <span className="stage-top"><Icon size={21} strokeWidth={1.6} aria-hidden="true" /><span className="stage-label"><span>{name}</span><strong>{summary}</strong></span><ChevronRight size={18} className="stage-chevron" aria-hidden="true" /></span>
            <span className="stage-reveal" id={`stage-description-${i}`} aria-hidden={!open}>
              <span className="stage-clip"><span className="stage-description">{description}</span></span>
            </span>
          </button>
        })}
      </div>
      <div className="system-preview" id="stage-preview" aria-live="polite" aria-atomic="true">
        <div className="panel-top"><span className="inline-flex items-center gap-2"><FileCode2 size={15} aria-hidden="true" /> Invoice export</span><span>{index + 1} / 4</span></div>
        <div className="stage-paper" key={current.name}>
          <div className="review-input"><h3>{current.source}</h3><p>{current.example}</p></div>
          <div className="wire"><ArrowDown size={18} aria-hidden="true"/></div>
          <div className="output-card"><GitMerge size={19} aria-hidden="true"/><div><strong>{current.output}</strong><p>{current.detail}</p></div></div>
        </div>
      </div>
    </div>
  </section>
}
