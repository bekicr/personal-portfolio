import { usePortfolio } from '../../context/PortfolioContext'
import { scrollToTarget } from '../../lib/smoothScroll'
import './Footer.css'

export default function Footer() {
  const { footerData, socialLinks } = usePortfolio()
  const onNavClick = (event, href) => {
    event.preventDefault()
    scrollToTarget(href)
  }

  return (
    <footer className="footer">
      <div className="ft-inner">
        <div className="ft-top">
          <div className="ft-brand-col">
            <a href="#top" className="ft-brand" onClick={(event) => onNavClick(event, '#top')}>
              {footerData.brand}
            </a>
            <p className="ft-tagline">{footerData.tagline}</p>
          </div>

          <ul className="ft-list" aria-label="Footer navigation">
            {footerData.navLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} onClick={(event) => onNavClick(event, link.href)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <ul className="ft-list" aria-label="Social links">
            {socialLinks.map((s) => (
              <li key={s.id}>
                <a href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="ft-bottom">
          <p>{footerData.copyright}</p>
        </div>
      </div>
    </footer>
  )
}
