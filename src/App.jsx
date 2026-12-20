import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { useEffect } from 'react'
import Header, { Brand } from './components/Header.jsx'
import System from './components/System.jsx'
import GateDemo from './components/GateDemo.jsx'
import ExportProof from './components/ExportProof.jsx'
import ReviewExample from './components/ReviewExample.jsx'
import UseCases from './components/UseCases.jsx'
import HumanReview from './components/HumanReview.jsx'
import { links, sections } from './links.js'
import fieldguide from './assets/fieldguide.svg'

function Hero() {
  return <section className="hero frame" aria-labelledby="hero-title">
    <div className="hero-intro">
      <h1 id="hero-title">Hold AI code to<br/>your standards.</h1>
      <p>Rail Labs turns review comments into tests that catch repeat mistakes in AI code.</p>
    </div>
    <ReviewExample/>
  </section>
}

function Results() {
  return <section className="results-section" id="results" aria-labelledby="results-heading">
    <div className="frame result-spread">
      <h2 id="results-heading"><span className="result-metric">40%</span> <span>more pull requests<br/>merged at Fieldguide.</span></h2>
      <div className="result-text">
        <img src={fieldguide} alt="Fieldguide" width="136" height="25"/>
        <p>Fieldguide observed this increase during the first quarter of Forge, its internal coding platform.</p>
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
        <p>Check the date the importer receives, even at midnight on New Year’s Eve.</p>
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
      <p className="company-summary">Our San Francisco team builds checks for AI-written code.</p>
    </div>
    <div className="founders">
      <div className="founder"><span>Co-founder & CEO</span><h3>Edward Ahn</h3><p>Previously researched AI agents at Apple and reinforcement learning at Carnegie Mellon.</p></div>
      <div className="founder"><span>Co-founder & CTO</span><h3>Zhengming Wang</h3><p>Built developer tools at Retool and helped scale Character.AI.</p></div>
    </div>
  </section>
}

export default function App() {
  useEffect(() => {
    const section = document.getElementById(window.location.hash.slice(1))
    section?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return <div id="top">
    <a className="skip-link" href="#main">Skip to content</a>
    <Header/>
    <main id="main">
      <Hero/>
      <System/>
      <UseCases/>
      <Results/>
      <GateDemo/>
      <Writing/>
      <HumanReview/>
      <Company/>
    </main>
    <footer className="frame site-footer">
      <div className="footer-main"><Brand/><nav aria-label="Footer">{sections.map(([label, href]) => <a href={href} key={href}>{label}</a>)}</nav></div>
      <div className="footer-bottom"><span>Rail Labs · Brand preview</span><a href="#top">Back to top <ArrowUp size={14}/></a></div>
    </footer>
  </div>
}
