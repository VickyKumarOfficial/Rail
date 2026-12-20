import { useRef, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, BookOpen } from 'lucide-react'
import Header, { Brand } from './components/Header.jsx'
import ContactDialog from './components/ContactDialog.jsx'
import System from './components/System.jsx'
import GateDemo from './components/GateDemo.jsx'
import { links, sections } from './links.js'
import envoy from './assets/envoy.svg'
import fieldguide from './assets/fieldguide.svg'
import airflow from './assets/airflow.webp'

function Hero({ onContact }) {
  return <>
    <section className="hero" aria-labelledby="hero-title">
      <picture className="hero-art">
        <source media="(max-width: 640px)" srcSet={import.meta.env.BASE_URL + 'art/flight-mobile.webp'} />
        <img src={import.meta.env.BASE_URL + 'art/flight.webp'} alt="" fetchPriority="high" />
      </picture>
      <div className="frame hero-frame">
        <div className="hero-copy">
          <a className="yc-link" href={links.company}><span aria-hidden="true">Y</span>Backed by Y Combinator<ArrowUpRight size={12}/></a>
          <h1 id="hero-title">Agent code,<br/>cleared to ship.</h1>
          <p>Plover turns your team’s review decisions into automated merge checks, so coding agents can ship changes on their own.</p>
          <div className="hero-actions">
            <button className="button button-primary" onClick={onContact}>Talk to the team <ArrowUpRight size={18}/></button>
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
      <figure className="result-figure" aria-label="Merged pull requests per engineer increased from one times baseline before Plover to three times baseline with Plover.">
        <figcaption>Pull requests per engineer</figcaption>
        <div className="bar-rows">
          <div className="bar-row"><div><span>Before Plover</span><strong>1×</strong></div><div className="bar before"/></div>
          <div className="bar-row"><div><span>With Plover</span><strong>3×</strong></div><div className="bar after"/></div>
        </div>
        <p>Fieldguide · One quarter</p>
      </figure>
    </div>
  </section>
}

function Writing() {
  return <section id="writing" className="writing-section">
    <div className="frame writing-grid">
      <div className="essay-art" aria-hidden="true"><img src={airflow} alt="" loading="lazy"/><span className="cover-label"><BookOpen size={16}/>Plover Labs</span></div>
      <div className="writing-copy">
        <div className="section-kicker"><span/>From the lab</div>
        <h2>Earned autonomy.</h2>
        <p>What should an agent ship on its own? Our thesis on turning a company’s engineering history into a record its agents can learn from.</p>
        <a className="text-link" href={links.essay}>Read the essay <ArrowUpRight size={16}/></a>
      </div>
    </div>
  </section>
}

function Company() {
  return <section id="company" className="section frame company-grid">
    <div>
      <div className="section-kicker"><span/>Company</div>
      <h2>Inside Plover Labs.</h2>
      <p className="company-summary">We’re a San Francisco team building systems that let coding agents take on real engineering work.</p>
      <a className="text-link" href={links.company}>Company profile <ArrowUpRight size={16}/></a>
    </div>
    <div className="founders">
      <a className="founder" href={links.edward}><span>Co-founder & CEO</span><h3>Edward Ahn <ArrowUpRight size={19}/></h3><p>Previously researched AI agents at Apple and reinforcement learning at Carnegie Mellon.</p></a>
      <a className="founder" href={links.zhengming}><span>Co-founder & CTO</span><h3>Zhengming Wang <ArrowUpRight size={19}/></h3><p>Built developer tools at Retool and helped scale Character.AI.</p></a>
    </div>
  </section>
}

export default function App() {
  const [contactOpen, setContactOpen] = useState(false)
  const opener = useRef(null)
  function onContact(event) {
    opener.current = event.currentTarget
    setContactOpen(true)
  }
  function closeContact() {
    setContactOpen(false)
    opener.current?.focus({ preventScroll: true })
  }
  return <div id="top">
    <a className="skip-link" href="#main">Skip to content</a>
    <Header onContact={onContact}/>
    <main id="main">
      <Hero onContact={onContact}/>
      <System/>
      <GateDemo/>
      <Results/>
      <Writing/>
      <Company/>
      <section className="contact-band">
        <div className="frame contact-row">
          <h2>Where does code wait<br/>on your team?</h2>
          <button className="button button-light" onClick={onContact}>Talk to the team <ArrowRight size={17}/></button>
        </div>
      </section>
    </main>
    <footer className="frame site-footer">
      <div className="footer-main"><Brand/><nav aria-label="Footer">{sections.map(([label, href]) => <a href={href} key={href}>{label}</a>)}<a href={links.careers}>Careers <ArrowUpRight size={12}/></a></nav></div>
      <div className="footer-bottom"><span>Plover Labs · Independent website concept</span><a href="#top">Back to top <ArrowUp size={14}/></a></div>
    </footer>
    {contactOpen && <ContactDialog onClose={closeContact}/>}
  </div>
}
