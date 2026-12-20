import { ArrowUp, ArrowUpRight } from 'lucide-react'
import Header, { Brand } from './components/Header.jsx'
import System from './components/System.jsx'
import GateDemo from './components/GateDemo.jsx'
import ExportProof from './components/ExportProof.jsx'
import ReviewExample from './components/ReviewExample.jsx'
import { links, sections } from './links.js'
import fieldguide from './assets/fieldguide.svg'

function Hero() {
  return <section className="hero frame" aria-labelledby="hero-title">
    <div className="hero-intro">
      <h1 id="hero-title">Hold AI code to<br/>your standards.</h1>
      <p>Rail Labs turns code review comments into tests. When AI repeats a mistake, the test blocks the change.</p>
    </div>
    <ReviewExample/>
  </section>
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

function Writing() {
  return <section id="writing" className="writing-section">
    <div className="frame writing-grid">
      <div className="writing-copy">
        <div className="section-kicker"><span/>From the lab</div>
        <h2>Which checks belong<br/>at merge?</h2>
        <p>Check a promise your software makes. An invoice importer needs the same date format every time, whichever method the AI uses to produce it.</p>
        <p>Test an awkward case, such as midnight on New Year’s Eve. If the team wants to change the format itself, that decision goes back to a person.</p>
      </div>
      <ExportProof/>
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
  return <div id="top">
    <a className="skip-link" href="#main">Skip to content</a>
    <Header/>
    <main id="main">
      <Hero/>
      <System/>
      <Results/>
      <GateDemo/>
      <Writing/>
      <Company/>
    </main>
    <footer className="frame site-footer">
      <div className="footer-main"><Brand/><nav aria-label="Footer">{sections.map(([label, href]) => <a href={href} key={href}>{label}</a>)}</nav></div>
      <div className="footer-bottom"><span>Rail Labs · Brand preview</span><a href="#top">Back to top <ArrowUp size={14}/></a></div>
    </footer>
  </div>
}
