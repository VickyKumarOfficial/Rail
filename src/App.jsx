import { useRef, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUp, ArrowUpRight } from 'lucide-react'
import Header, { Brand } from './components/Header.jsx'
import EssayDialog from './components/EssayDialog.jsx'
import System from './components/System.jsx'
import GateDemo from './components/GateDemo.jsx'
import ExportProof from './components/ExportProof.jsx'
import { links, sections } from './links.js'
import envoy from './assets/envoy.svg'
import fieldguide from './assets/fieldguide.svg'
import airflow from './assets/airflow.webp'

function Hero({ version, onSelect }) {
  return <>
    <section className="hero" aria-labelledby="hero-title">
      <div className="frame hero-frame">
        <div className="hero-copy">
          <h1 id="hero-title">Check AI code<br/>before it ships.</h1>
          <p>Rail Labs turns code review comments into automatic checks. When an AI’s change breaks a team rule, the check blocks it until it’s fixed.</p>
          <div className="hero-actions">
            <a className="hero-secondary" href="#system"><ArrowDown size={17} aria-hidden="true"/>How it works</a>
          </div>
        </div>
        <ExportProof version={version} onSelect={onSelect} />
      </div>
    </section>
    <section className="customer-strip" aria-label="Production customers">
      <div className="frame strip-row">
        <p>In production at</p>
        <div className="customer-marks"><img src={envoy} alt="Envoy" /><img src={fieldguide} alt="Fieldguide" /></div>
        <a className="strip-link" href="#results">Customer results <ArrowDown size={14}/></a>
      </div>
    </section>
  </>
}

function Results() {
  return <section className="results-section" id="results" aria-labelledby="results-heading">
    <div className="frame result-spread">
      <h2 id="results-heading"><span className="result-metric">3×</span> <span>as many code changes<br/>merged per engineer.</span></h2>
      <div className="result-text">
        <img src={fieldguide} alt="Fieldguide" width="136" height="25"/>
        <p>Fieldguide reported this increase over one quarter. Team size and change size stayed the same.</p>
        <a className="text-link" href={links.customer}>Read Fieldguide’s story <ArrowUpRight size={16}/></a>
      </div>
    </div>
  </section>
}

function Writing({ onRead }) {
  return <section id="writing" className="writing-section">
    <div className="frame writing-grid">
      <div className="essay-art" aria-hidden="true"><img src={airflow} alt="" loading="lazy"/></div>
      <div className="writing-copy">
        <div className="section-kicker"><span/>From the lab</div>
        <h2>Which checks belong<br/>at merge?</h2>
        <p>Automate a rule when the team can name the expected result and give an example that would fail.</p>
        <button className="text-link" onClick={onRead}>Read the field note <ArrowRight size={16}/></button>
      </div>
    </div>
  </section>
}

function Company() {
  return <section id="company" className="section frame company-grid">
    <div>
      <div className="section-kicker"><span/>Company</div>
      <h2>Inside Rail Labs.</h2>
      <p className="company-summary">We’re a San Francisco team building systems that let coding agents take on real engineering work.</p>
    </div>
    <div className="founders">
      <div className="founder"><span>Co-founder & CEO</span><h3>Edward Ahn</h3><p>Previously researched AI agents at Apple and reinforcement learning at Carnegie Mellon.</p></div>
      <div className="founder"><span>Co-founder & CTO</span><h3>Zhengming Wang</h3><p>Built developer tools at Retool and helped scale Character.AI.</p></div>
    </div>
  </section>
}

export default function App() {
  const [essayOpen, setEssayOpen] = useState(false)
  const [version, setVersion] = useState(0)
  const opener = useRef(null)
  function onRead(event) {
    opener.current = event.currentTarget
    setEssayOpen(true)
  }
  function closeEssay() {
    setEssayOpen(false)
    opener.current?.focus({ preventScroll: true })
  }
  return <div id="top">
    <a className="skip-link" href="#main">Skip to content</a>
    <Header/>
    <main id="main">
      <Hero version={version} onSelect={setVersion}/>
      <System/>
      <Results/>
      <GateDemo version={version} onSelect={setVersion}/>
      <Writing onRead={onRead}/>
      <Company/>
    </main>
    <footer className="frame site-footer">
      <div className="footer-main"><Brand/><nav aria-label="Footer">{sections.map(([label, href]) => <a href={href} key={href}>{label}</a>)}</nav></div>
      <div className="footer-bottom"><span>Rail Labs · Brand preview</span><a href="#top">Back to top <ArrowUp size={14}/></a></div>
    </footer>
    {essayOpen && <EssayDialog onClose={closeEssay}/>}
  </div>
}
