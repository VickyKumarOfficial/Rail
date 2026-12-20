import mark from '../assets/mark.svg'

export function Brand() {
  return <a className="brand" href="#top" aria-label="Rail Labs home"><img src={mark} alt="" />Rail Labs</a>
}

export default function Header() {
  return <header className="site-header">
    <div className="frame nav-row"><Brand/></div>
  </header>
}
