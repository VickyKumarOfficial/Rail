import { useRef, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUp, ArrowUpRight } from 'lucide-react'
import Header, { Brand } from './components/Header.jsx'
import EssayDialog from './components/EssayDialog.jsx'
import System from './components/System.jsx'
import GateDemo from './components/GateDemo.jsx'
import { links, sections } from './links.js'
import envoy from './assets/envoy.svg'
import fieldguide from './assets/fieldguide.svg'
import airflow from './assets/airflow.webp'

function Hero() {
  return <>
    <section className="hero" aria-labelledby="hero-title">
      <picture className="hero-art">
        <source media="(max-width: 640px)" srcSet={import.meta.env.BASE_URL + 'art/rail-junction-mobile.webp'} />
        <img src={import.meta.env.BASE_URL + 'art/rail-junction.webp'} alt="" fetchPriority="high" />
      </picture>
      <div className="frame hero-frame">
        <div className="hero-copy">
          <div className="product-line"><span aria-hidden="true"/>Deterministic merge checks</div>
          <h1 id="hero-title">Agent code,<br/>clear to merge.</h1>
          <p>Rail Labs turns your team’s review decisions into automated merge checks, so coding agents can ship changes on their own.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#verifier">Try the verifier <ArrowRight size={17}/></a>
            <a className="hero-secondary" href="#system">Explore the system <ArrowDown size={15}/></a>
          </div>
        </div>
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
  return <section className="results-section section frame" id="results">
    <div className="section-kicker"><span/>Customer results</div>
    <div className="result-spread">
      <div className="result-text">
        <img src={fieldguide} alt="Fieldguide" width="136" height="25"/>
        <h2>More code shipped.<br/>Same team.</h2>
        <p>At Fieldguide, merged pull requests per engineer tripled in one quarter. Headcount and pull request size stayed the same.</p>
        <a className="text-link" href={links.customer}>Read Fieldguide’s story <ArrowUpRight size={16}/></a>
      </div>
      <figure className="result-figure" aria-label="Merged pull requests per engineer tripled over one quarter.">
        <figcaption>Pull requests per engineer</figcaption>
        <div className="bar-rows">
          <div className="bar-row"><div><span>Baseline</span><strong>1×</strong></div><div className="bar before"/></div>
          <div className="bar-row"><div><span>End of quarter</span><strong>3×</strong></div><div className="bar after"/></div>
        </div>
        <p>Fieldguide · One quarter</p>
      </figure>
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
        <p>A familiar review comment can become a permanent check. The hard part is deciding exactly what that check should prove.</p>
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
      <Hero/>
      <System/>
      <GateDemo/>
      <Results/>
      <Writing onRead={onRead}/>
      <Company/>
      <section className="closing-band">
        <div className="frame closing-row">
          <h2>See what clears<br/>the merge gate.</h2>
          <a className="button button-light" href="#verifier">Run the example <ArrowRight size={17}/></a>
        </div>
      </section>
    </main>
    <footer className="frame site-footer">
      <div className="footer-main"><Brand/><nav aria-label="Footer">{sections.map(([label, href]) => <a href={href} key={href}>{label}</a>)}</nav></div>
      <div className="footer-bottom"><span>Rail Labs · Brand preview</span><a href="#top">Back to top <ArrowUp size={14}/></a></div>
    </footer>
    {essayOpen && <EssayDialog onClose={closeEssay}/>}
  </div>
}
