import { Link } from 'react-router-dom'
import './Footer.css'

const footerLinks = [
  { label: 'About Nuevo Rental', href: '/about' },
  { label: 'Rent Products', href: '/rent-products' },
  { label: 'Corporate Rentals', href: '/corporate' },
  { label: 'Locations', href: '/locations' },
  { label: 'Support', href: '/support' },
  { label: 'Terms & Conditions', href: '/#terms' },
  { label: 'Privacy Policy', href: '/#privacy' },
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <span className="footer-logo-icon">nr</span>
            <span className="footer-logo-text">nuevo rental</span>
          </Link>
          <p className="footer-tagline">
            Affordable IT & electronics rental across major metro cities in India.
          </p>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <ul className="footer-links">
            {footerLinks.map((link) => (
              <li key={link.label}>
                {link.href.startsWith('/') && !link.href.includes('#') ? (
                  <Link to={link.href}>{link.label}</Link>
                ) : (
                  <a href={link.href}>{link.label}</a>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <p>&copy; Nuevo Rental. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
