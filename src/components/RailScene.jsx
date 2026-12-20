import { useEffect, useId, useRef, useState } from 'react'
import { Check, Play, RotateCcw, Wrench } from 'lucide-react'
import { revisions, runGate } from '../gate.js'
import poses from '../../public/art/railcar-poses.json'
import './RailScene.css'

const art = import.meta.env.BASE_URL + 'art/'
const stop = 18
const destination = poses.frames.length - 1

// Each pose comes from the same camera, rails, and carriage as the engraving.
// Interpolating its footprint keeps the wheels moving smoothly between poses.
function carriageAt(position) {
  const index = Math.floor(position)
  const start = poses.frames[index]
  const end = poses.frames[Math.min(index + 1, destination)]
  const mix = n => start[n] + (end[n] - start[n]) * (position - index)
  const [, , , , left, top, width, height] = poses.frames[Math.round(position)]
  return { x: mix(0), y: mix(1), width: mix(2), height: mix(3), crop: [left, top, width, height].join(' ') }
}

function Signal({ clear }) {
  return <g transform="translate(858 277)">
    <path d="m-6 0 11 2 3-2-10-2z" fill="#9eb5a1" stroke="#23493e" strokeWidth=".9" />
    <path d="M-2-.4v-60h3V0z" fill="#d7ded0" stroke="#244e42" strokeWidth="1.15" />
    <path d="M-1-1v-56M3-6v-43m-4 7h5m-5 6h5m-5 6h5m-5 6h5m-5 6h5" fill="none" stroke="#496d5b" strokeWidth=".9" />
    <g transform="translate(0 -54)">
      <g className="rail-semaphore" style={{ transform: clear ? 'rotate(-55deg)' : 'rotate(0deg)' }}>
        <path d="M-6 3v-6h43l4 3-4 3z" fill={clear ? '#4f8060' : '#c85e3e'} stroke="#28493d" strokeWidth="1.15" />
        <path d="M24-2.6h5v5.2h-5z" fill="#f6f4e8" />
      </g>
      <rect x="-7" y="-9" width="13" height="19" rx="6" fill="#244b3d" stroke="#133e32" />
      <circle cy="-3.5" cx="-.5" r="3.6" fill={clear ? '#496051' : '#ff8550'} />
      <circle cy="4.4" cx="-.5" r="3.1" fill={clear ? '#b8e39c' : '#617468'} />
    </g>
  </g>
}

function Railway({ position, clear }) {
  const atlasId = useId()
  const train = carriageAt(position)
  const x = train.x + train.width * .59
  const y = train.y + train.height * .19
  // Keep the two leaders apart as the carriage rounds the near end of the bend.
  const agentLabelVisible = position < 34 || position > 63
  return <div className="rail-drawing" aria-hidden="true">
    <div className="rail-plane">
      <picture>
        <source media="(max-width: 800px)" srcSet={art + 'rail-junction-mobile.webp'} />
        <img src={art + 'rail-junction.webp'} alt="" width="735" height="650" fetchPriority="high" />
      </picture>
      <svg className="rail-overlay" viewBox="705 0 735 650" focusable="false">
        <defs>
          <image id={atlasId} href={art + 'railcar-poses.webp'} width={poses.width} height={poses.height} />
        </defs>
        <svg x={train.x} y={train.y} width={train.width} height={train.height} viewBox={train.crop} preserveAspectRatio="none" overflow="hidden">
          <use href={'#' + atlasId} />
        </svg>
        <Signal clear={clear} />
        <g className="rail-annotation">
          <path d="M853 217 834 188h-76" />
          <text x="756" y="182">Merge gate</text>
        </g>
        <g className="rail-annotation rail-change-label" opacity={agentLabelVisible ? 1 : 0} transform={`translate(${x} ${y})`}>
          <path d="M0 -3 18 -37h16" />
          <circle cy="-3" r="2.5" />
          <text x="40" y="-32">Agent change</text>
        </g>
      </svg>
    </div>
  </div>
}

function useReducedMotion() {
  const query = '(prefers-reduced-motion: reduce)'
  const [reduced, setReduced] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const media = window.matchMedia(query)
    const onChange = () => setReduced(media.matches)
    onChange()
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])
  return reduced
}

const display = {
  ready: ['UTC date check', 'Requires YYYY-MM-DD.', 'Test gate'],
  approaching: ['Checking change', 'The agent change approaches the signal.', 'Checking…'],
  held: ['Change held', '', 'Apply fix'],
  cleared: ['Signal cleared', 'The corrected date format passed.', 'Cleared'],
  merging: ['Passing the gate', 'All required checks passed.', 'Merging…'],
  merged: ['Change merged', '', 'Replay'],
}

export default function RailScene() {
  const [phase, setPhase] = useState('ready')
  const [position, setPosition] = useState(0)
  const [checks, setChecks] = useState([])
  const positionRef = useRef(0)
  const reduced = useReducedMotion()
  const clear = ['cleared', 'merging', 'merged'].includes(phase)
  const busy = ['approaching', 'cleared', 'merging'].includes(phase)
  const [title, hint, label] = display[phase]
  const failure = checks.find(check => !check.passed)
  let detail = hint
  if (phase === 'held' && failure) detail = `Got ${failure.actual}. Expected ${failure.expected}.`
  if (phase === 'merged') detail = `All ${checks.length} date checks passed.`

  useEffect(() => {
    if (phase === 'cleared') {
      const timer = window.setTimeout(() => setPhase('merging'), reduced ? 650 : 900)
      return () => window.clearTimeout(timer)
    }
    if (phase !== 'approaching' && phase !== 'merging') return

    const approaching = phase === 'approaching'
    const start = positionRef.current
    const end = approaching ? stop : destination
    const duration = reduced ? 0 : approaching ? 1550 : 2700
    const began = performance.now()
    let request
    function advance(now) {
      const t = duration ? Math.min(1, (now - began) / duration) : 1
      const eased = approaching ? 1 - (1 - t) ** 2 : t * t * (3 - 2 * t)
      positionRef.current = start + (end - start) * eased
      setPosition(positionRef.current)
      if (t < 1) {
        request = requestAnimationFrame(advance)
      } else if (approaching) {
        const results = runGate(revisions[0])
        setChecks(results)
        setPhase(results.every(result => result.passed) ? 'cleared' : 'held')
      } else {
        setPhase('merged')
      }
    }
    request = requestAnimationFrame(advance)
    return () => cancelAnimationFrame(request)
  }, [phase, reduced])

  function operate() {
    if (busy) return
    if (phase === 'held') {
      const results = runGate(revisions[1])
      setChecks(results)
      setPhase(results.every(result => result.passed) ? 'cleared' : 'held')
    } else {
      positionRef.current = 0
      setPosition(0)
      setChecks([])
      setPhase('approaching')
    }
  }

  const Icon = phase === 'held' ? Wrench : phase === 'merged' ? RotateCcw : clear ? Check : Play
  return <figure className="rail-scene" aria-label="A train represents an agent change. The railway signal holds the change until its merge checks pass.">
    <Railway position={position} clear={clear} />
    <figcaption className={'rail-console rail-state-' + phase}>
      <div className="rail-readout" role="status" aria-live="polite" aria-atomic="true">
        <strong><i aria-hidden="true" />{title}</strong>
        <span>{detail}</span>
      </div>
      <button className="rail-operate" type="button" onClick={operate} aria-disabled={busy}>
        <Icon size={14} strokeWidth={1.8} aria-hidden="true" />{label}
      </button>
    </figcaption>
  </figure>
}
