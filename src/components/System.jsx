import { useEffect, useRef, useState } from 'react'
import { ArrowDown, Braces, Check, ChevronRight, CircleCheck, CornerDownRight, FileCode2, GitMerge, GitPullRequest, History, Layers, MessageSquare, RotateCw, ScanLine } from 'lucide-react'

const stages = [
  { name: 'Context', icon: Layers, headline: 'Learn the codebase', description: 'Past reviews, decisions, and incidents tell Rail Labs which conventions matter here.', output: 'A repository convention', detail: 'Invoice exports use UTC calendar dates.', input: [['Code review', 'Keep the export date stable.'], ['Team decision', 'Use YYYY-MM-DD for invoices.'], ['Past incident', 'A locale change broke an import.']] },
  { name: 'Constraints', icon: Braces, headline: 'Write the constraint', description: 'Turn a recurring mistake into a precise condition that a verifier can test.', output: 'A repeatable check', detail: 'The exported value must equal the expected UTC date.', input: [['Convention', 'Use a UTC calendar date.'], ['Example input', '2026-03-08T09:15:00Z'], ['Expected output', '2026-03-08']] },
  { name: 'Gate', icon: ScanLine, headline: 'Decide what ships', description: 'Run the check on the proposed change. The result decides whether the change can pass this gate.', output: 'Merge decision', detail: 'A mismatch holds the change for correction.', input: [['Proposed change', 'Format the date for display.'], ['Actual output', '3/8/2026'], ['Compare', 'Expected 2026-03-08.']] },
  { name: 'Loop', icon: RotateCw, headline: 'Keep the lesson', description: 'Carry each outcome into future work. The same check protects the next change.', output: 'A lasting guardrail', detail: 'The next agent inherits the date check.', input: [['Correction', 'Return the UTC date.'], ['Check result', 'Expected and actual match.'], ['Next pull request', 'Run the same check again.']] },
]
const rowIcons = [GitPullRequest, MessageSquare, History]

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
      <h2>Your codebase already<br className="desktop-break" /> knows the rules.</h2>
      <p>Rail Labs learns what your engineers look for in review and builds those checks into the path to merge.</p>
    </div>
    <div className="system-grid">
      <div ref={list} className="stage-list" role="group" aria-label="Explore system stages"
        onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setInteraction(null) }}
        onKeyDown={event => { if (event.key === 'Escape') setInteraction(null) }}>
        {stages.map(({ name, icon: Icon, description }, i) => {
          const open = interaction !== null && i === index
          return <button key={name} className="stage-button" aria-controls={`stage-description-${i} stage-preview`} aria-expanded={open}
            onPointerMove={event => { if (event.pointerType === 'mouse' && (!open || interaction !== 'hover')) showStage(i, 'hover') }}
            onPointerDown={event => { pointerType.current = event.pointerType }}
            onFocus={event => { if (event.currentTarget.matches(':focus-visible')) showStage(i, 'disclosure') }}
            onClick={event => activateStage(event, i)}>
            <span className="stage-top"><Icon size={21} strokeWidth={1.6} /><span>{name}</span><ChevronRight size={18} className="stage-chevron" /></span>
            <span className="stage-reveal" id={`stage-description-${i}`} aria-hidden={!open}>
              <span className="stage-clip"><span className="stage-description">{description}</span></span>
            </span>
          </button>
        })}
      </div>
      <div className="system-preview" id="stage-preview" aria-live="polite" aria-atomic="true">
        <div className="panel-top"><span className="inline-flex items-center gap-2"><FileCode2 size={14} /> Worked example</span><span>{index + 1} / 4</span></div>
        <div className="stage-paper" key={current.name}>
          <h3>{current.headline}</h3>
          <div className="input-stack">{current.input.map(([name, value], i) => {
            const Icon = rowIcons[i]
            return <div className="input-row" key={name}><Icon size={15}/><div><strong>{name}</strong><p>{value}</p></div><Check size={13} className="row-check"/></div>
          })}</div>
          <div className="wire"><ArrowDown size={16}/></div>
          <div className="output-card"><GitMerge size={18}/><div><strong>{current.output}</strong><p>{current.detail}</p></div></div>
        </div>
        <div className="panel-foot"><CornerDownRight size={13}/> Invoice date format <CircleCheck size={14}/></div>
      </div>
    </div>
  </section>
}
