import {Link} from "react-router-dom";
import { routes } from '../Routes.jsx'
import { useLanguage } from '../LanguageContext.jsx'
import './Header.css'

function Header() {
  const { lang, changeLang } = useLanguage()

  return (
    <header className="header">
      <Link to="/" className="logo">Ing. Martin Jevin</Link>
      <nav className="nav">
          {routes.map((route) => (
              <Link key={route.path} to={route.path}>{route.label[lang]}</Link>
          ))}
          <span className="lang-switch">
            <button type="button" className={lang === 'sk' ? 'active' : ''} onClick={() => changeLang('sk')}>SK</button>
            <span className="lang-divider">/</span>
            <button type="button" className={lang === 'en' ? 'active' : ''} onClick={() => changeLang('en')}>EN</button>
          </span>
      </nav>
    </header>
  )
}

export default Header
