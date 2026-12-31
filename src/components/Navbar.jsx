import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Phone, X } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/photoshoot', label: 'Photoshoot' },
  { to: '/career', label: 'Career' },
  { to: '/contact', label: 'Contact' }
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link className="brand" to="/" aria-label="The Digital Pulse MB Home">
          <span className="brand-logo-wrap">
            <img
              className="brand-mark-img"
              src="/assets/img/logo-mb.jpg"
              alt="The Digital Pulse MB Logo"
            />
          </span>
          <span className="brand-text">
            <span className="brand-name">
              The Digital <span>Pulse MB</span>
            </span>
            <span className="brand-tag">Mayank Bhandari · MERN Studio</span>
          </span>
        </Link>

        <nav aria-label="Main Navigation">
          <ul className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `nav-link ${isActive ? 'is-active' : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <a
            className="nav-phone"
            href={`tel:${STUDIO_INFO.phoneCall.replace(/\s+/g, '')}`}
            aria-label={`Call ${STUDIO_INFO.phoneDisplay}`}
          >
            <Phone size={14} aria-hidden="true" />
            {STUDIO_INFO.phoneDisplay}
          </a>
          <Link className="btn btn--gold btn--sm" to="/contact">
            Start a Project
          </Link>
          <button
            className="nav-toggle"
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
