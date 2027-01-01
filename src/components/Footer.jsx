import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { STUDIO_INFO, buildWhatsAppLink } from '../data/studioData';

export default function Footer() {
  const [apiStatus, setApiStatus] = useState({ label: 'API: Checking...', ok: true });

  useEffect(() => {
    let active = true;
    fetch('/api/health')
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        if (!active) return;
        const dbLabel = data.database === 'mongodb' ? 'MongoDB Atlas' : 'Express Ready';
        setApiStatus({ label: `MERN API: Online (${dbLabel})`, ok: true });
      })
      .catch(() => {
        if (!active) return;
        setApiStatus({ label: 'MERN API: Offline Preview', ok: false });
      });
    return () => {
      active = false;
    };
  }, []);

  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link className="brand" to="/">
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
                <span className="brand-tag">Mayank Bhandari · New Delhi</span>
              </span>
            </Link>
            <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--text-muted)', maxWidth: '36ch' }}>
              {STUDIO_INFO.tagline}. 3D Animation Websites, Advanced MERN Web Apps, 3D Photo Albums, Advanced Logo Sets &amp; SEO growth systems.
            </p>
          </div>

          <div className="footer-col">
            <h4>Navigation</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/projects">MERN Projects &amp; Album</Link></li>
              <li><Link to="/services">Services &amp; Pricing</Link></li>
              <li><Link to="/about">About Mayank</Link></li>
              <li><Link to="/photoshoot">Photoshoot</Link></li>
              <li><Link to="/career">Career (2 Hr/Day)</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Packages</h4>
            <ul className="footer-links">
              <li><Link to="/services#website-plans">3D Animation Web (₹1,00,000)</Link></li>
              <li><Link to="/services#website-plans">MERN Web App (₹49,999+)</Link></li>
              <li><Link to="/services#website-plans">Business Sites (₹14,999+)</Link></li>
              <li><Link to="/services#weekly-packages">Advanced Logos (5 / 10 Set)</Link></li>
              <li><Link to="/services#weekly-packages">3D Album (5 / 10 / 15 Pg)</Link></li>
              <li><Link to="/services#extra-addons">Maintenance, Hosting &amp; Leads</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Direct Contact</h4>
            <ul className="footer-links">
              <li><a href="tel:+919818939914">Call: +91 9818939914</a></li>
              <li>
                <a
                  href={buildWhatsAppLink(
                    STUDIO_INFO.waClientNumber,
                    'Hi Mayank! I would like to discuss a project with The Digital Pulse MB.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp: +91 9354745077
                </a>
              </li>
              <li>
                <a href={`mailto:${STUDIO_INFO.email}`}>{STUDIO_INFO.email}</a>
              </li>
              <li>
                <a href={STUDIO_INFO.githubUrl} target="_blank" rel="noopener noreferrer">
                  GitHub: Mayank-Bhandari193
                </a>
              </li>
              <li>
                <a href={STUDIO_INFO.linkedinUrl} target="_blank" rel="noopener noreferrer">
                  LinkedIn: Mayank Bhandari
                </a>
              </li>
              <li>{STUDIO_INFO.location}</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {year} {STUDIO_INFO.brand} — {STUDIO_INFO.founder}. Built with MERN Stack &amp; Vercel.
          </span>
          <span className="api-pill">
            <span
              className="live-dot"
              style={{
                background: apiStatus.ok ? 'var(--green-400)' : 'var(--gold-400)',
                boxShadow: 'none'
              }}
              aria-hidden="true"
            />
            {apiStatus.label}
          </span>
        </div>
      </div>
    </footer>
  );
}
