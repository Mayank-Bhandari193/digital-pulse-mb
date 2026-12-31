import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Download, Lock, Unlock } from 'lucide-react';
import { STUDIO_INFO, buildWhatsAppLink } from '../data/studioData';
import SectionHeader from '../components/SectionHeader';

const ROLES = [
  {
    role: 'Graphic Designer (₹50/Post)',
    stipend: '₹50 / Post',
    desc: 'Design social media posts, flyers & carousels using Canva Pro, Photoshop, or Figma.',
    bullets: ['Weekly Stipend: ₹50 per approved post', 'Only 2 hr/day · Student & Fresher friendly']
  },
  {
    role: 'Reel / AI Video Creator (₹300/Video)',
    stipend: '₹300 / Video',
    desc: 'Create 15–30 sec vertical Instagram Reels, YouTube Shorts & AI videos with hooks & captions.',
    bullets: ['Weekly Stipend: ₹300 per Reel / AI Video', 'CapCut / Premiere Pro + AI Video tools']
  },
  {
    role: 'SEO & Schedule Strategy (₹300/Strategy)',
    stipend: '₹300 / Strategy',
    desc: 'Prepare search-intent Titles, keyword Descriptions, Hashtags & Weekly Content Schedules.',
    bullets: ['Weekly Stipend: ₹300 per Strategy Set', 'YouTube & Instagram keyword research']
  },
  {
    role: 'YouTube Cartoon Video & More (Stipend Varies)',
    stipend: 'Stipend Varies',
    desc: 'Build YouTube Cartoon Videos, 2D explainers, voice/character shorts & custom creative tasks.',
    bullets: ['Weekly Stipend varies by duration & complexity', 'Only 2 hours/day · Beginner friendly']
  },
  {
    role: 'Product Image Retoucher',
    stipend: 'Stipend Varies',
    desc: 'Clean background removal, shadow cleanup & marketplace resizing for e-commerce sellers.',
    bullets: ['Weekly Stipend per batch completed', 'Amazon / Flipkart / Meesho catalog style']
  },
  {
    role: 'Frontend / MERN Intern',
    stipend: 'Stipend Varies',
    desc: 'Assist Mayank Bhandari with React, Tailwind/CSS, Express APIs & responsive layouts.',
    bullets: ['Weekly / Per-Task Stipend + portfolio credit', 'Great for BCA/MCA/B.Tech freshers']
  }
];

export default function CareerPage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    role: 'Graphic Designer (₹50/Post)',
    experience: 'Fresher (2 Hr/Day)',
    city: '',
    portfolio: '',
    note: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  // Admin Vault state
  const [pin, setPin] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [applications, setApplications] = useState([]);
  const [vaultError, setVaultError] = useState('');

  const handleApply = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);

    try {
      const res = await fetch('/api/careers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus({ ok: false, msg: data.error || 'Please check all required fields.' });
        setSubmitting(false);
        return;
      }

      const waMsg = `Hi Mayank! Career Application (2 Hr/Day):\nName: ${form.name}\nPhone: ${form.phone}\nRole: ${form.role}\nTrack: ${form.experience}\nCity: ${form.city || 'Remote'}\nPortfolio: ${form.portfolio}\nNote: ${form.note}`;
      const waUrl = buildWhatsAppLink(STUDIO_INFO.waHiringNumber, waMsg);
      setStatus({
        ok: true,
        msg: `Application saved (${data.storage}) & ready for WhatsApp. Shortlisted candidates get a response within 7 days.`,
        waUrl
      });
      setForm({
        name: '',
        phone: '',
        email: '',
        role: form.role,
        experience: form.experience,
        city: '',
        portfolio: '',
        note: ''
      });
    } catch {
      setStatus({ ok: false, msg: 'Network error while saving. Please message WhatsApp +91 9818939914 directly.' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleUnlock = async (e) => {
    e.preventDefault();
    setVaultError('');
    try {
      const res = await fetch('/api/careers', {
        headers: { 'x-admin-pin': pin.trim() }
      });
      const data = await res.json();
      if (!res.ok) {
        setVaultError(data.error || 'Invalid Admin Passcode.');
        return;
      }
      setApplications(data.items || []);
      setUnlocked(true);
    } catch {
      setVaultError('Unable to reach backend API.');
    }
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(applications, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `digital-pulse-careers-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>Career</span>
          </div>
          <span className="eyebrow eyebrow--gold">
            Employee / Freelancer / 12th Student / Intern / Fresher · Only 2 Hr/Day
          </span>
          <h1>
            Weekly Stipend <span className="text-gradient">2 Hr/Day Opportunities</span>
          </h1>
          <p>
            Work <strong>only 2 hours per day</strong> with weekly stipend payouts — Graphic Post <strong>₹50</strong>, Reel/AI Video <strong>₹300</strong>, SEO Strategy <strong>₹300</strong>, YouTube Cartoon Video &amp; more. Shortlisted candidates receive a response within <strong>7 days</strong> via Mail, WhatsApp (<strong>{STUDIO_INFO.phoneCall}</strong>), or Call.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Open Tracks · Weekly Stipend"
            center
            title="Pick a Role to Auto-Fill Application"
            subtitle="Designed for students, freshers, interns & part-time creators looking for structured 2 hr/day sprints."
          />

          <div className="grid-3">
            {ROLES.map((item) => (
              <article className="glass-card" key={item.role}>
                <div>
                  <div className="card-top">
                    <span className="card-tag">Only 2 Hr / Day</span>
                    <span className="tier-price">{item.stipend}</span>
                  </div>
                  <h3>{item.role}</h3>
                  <p>{item.desc}</p>
                  <ul className="check-list" style={{ marginTop: '0.85rem' }}>
                    {item.bullets.map((b) => (
                      <li key={b}>
                        <Check size={16} aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  className="btn btn--outline btn--sm"
                  href="#career-apply"
                  onClick={() => setForm((prev) => ({ ...prev, role: item.role }))}
                >
                  Apply for Role →
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--surface" id="career-apply">
        <div className="container contact-layout">
          <div className="contact-info-stack">
            <div className="contact-card">
              <div>
                <span className="eyebrow eyebrow--gold">7-Day Review Window</span>
                <h2 style={{ fontSize: '1.2rem', margin: '0.75rem 0 0.35rem' }}>Direct Hiring WhatsApp</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.75rem' }}>
                  All applications save securely to our Express/MongoDB Admin Vault so public visitors never see your personal details.
                </p>
                <a
                  className="btn btn--whatsapp btn--sm"
                  href={buildWhatsAppLink(
                    STUDIO_INFO.waHiringNumber,
                    'Hi Mayank! I am applying for the 2 hr/day weekly stipend opportunity.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp {STUDIO_INFO.phoneDisplay} →
                </a>
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            <span className="eyebrow eyebrow--gold">Application Form</span>
            <h2 style={{ fontSize: '1.55rem', margin: '0.75rem 0 0.4rem' }}>Apply (2 Hr/Day · Weekly Stipend)</h2>

            <form onSubmit={handleApply}>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="c-name">Full Name *</label>
                  <input
                    id="c-name"
                    className="form-control"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g., Rohan Verma"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="c-phone">Phone / WhatsApp *</label>
                  <input
                    id="c-phone"
                    className="form-control"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="e.g., 98XXXXXXXX"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="c-email">Email</label>
                  <input
                    id="c-email"
                    className="form-control"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="name@email.com"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="c-role">Role *</label>
                  <select
                    id="c-role"
                    className="form-control"
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                  >
                    {ROLES.map((r) => (
                      <option key={r.role} value={r.role}>{r.role}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="c-exp">Category *</label>
                  <select
                    id="c-exp"
                    className="form-control"
                    value={form.experience}
                    onChange={(e) => setForm({ ...form, experience: e.target.value })}
                  >
                    <option value="Fresher (2 Hr/Day)">Fresher (Only 2 Hr/Day)</option>
                    <option value="College Intern (2 Hr/Day)">Intern (Only 2 Hr/Day)</option>
                    <option value="12th Student (2 Hr/Day)">12th Student (Only 2 Hr/Day)</option>
                    <option value="Freelancer (2 Hr/Day)">Freelancer (Only 2 Hr/Day)</option>
                    <option value="Part-Time Employee (2 Hr/Day)">Employee (Only 2 Hr/Day)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="c-city">City / Mode</label>
                  <input
                    id="c-city"
                    className="form-control"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    placeholder="e.g., New Delhi / Remote"
                  />
                </div>
                <div className="form-group form-group--full">
                  <label htmlFor="c-portfolio">Portfolio / GitHub / Drive Link *</label>
                  <input
                    id="c-portfolio"
                    className="form-control"
                    required
                    value={form.portfolio}
                    onChange={(e) => setForm({ ...form, portfolio: e.target.value })}
                    placeholder="https://github.com/... or Google Drive link"
                  />
                </div>
                <div className="form-group form-group--full">
                  <label htmlFor="c-note">Tools &amp; Short Note *</label>
                  <textarea
                    id="c-note"
                    className="form-control"
                    rows={3}
                    required
                    value={form.note}
                    onChange={(e) => setForm({ ...form, note: e.target.value })}
                    placeholder="Mention your top tools, skills, and availability..."
                  />
                </div>
                <div className="form-group form-group--full">
                  <button className="btn btn--gold" type="submit" disabled={submitting} style={{ width: '100%' }}>
                    {submitting ? 'Submitting to API...' : 'Submit Application →'}
                  </button>
                </div>
              </div>
            </form>

            {status && (
              <div className={`form-feedback ${status.ok ? 'form-feedback--success' : 'form-feedback--error'}`}>
                <p>{status.msg}</p>
                {status.waUrl && (
                  <a
                    href={status.waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'var(--cyan-300)', textDecoration: 'underline' }}
                  >
                    Also Send on WhatsApp ({STUDIO_INFO.phoneDisplay}) →
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* API-backed Admin Vault */}
      <section className="section" id="admin-portal">
        <div className="container">
          <SectionHeader
            eyebrow="Restricted Access"
            center
            title="Admin Application Vault"
            subtitle="Authenticated against Express /api/careers (MongoDB) — public visitors cannot view submissions."
          />

          <div className="admin-vault">
            {!unlocked ? (
              <div style={{ textAlign: 'center' }}>
                <Lock size={28} color="var(--gold-300)" style={{ marginBottom: '0.6rem' }} />
                <h3>Applications Locked for Admin Only</h3>
                <form className="admin-unlock-form" onSubmit={handleUnlock}>
                  <input
                    className="form-control"
                    type="password"
                    placeholder="Enter Admin Passcode..."
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    required
                  />
                  <button className="btn btn--gold" type="submit">Unlock Vault</button>
                </form>
                {vaultError && <p style={{ color: 'var(--red-400)', marginTop: '0.75rem', fontSize: '0.88rem' }}>{vaultError}</p>}
              </div>
            ) : (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Unlock size={18} color="var(--green-400)" />
                    <h3>Candidate Submissions ({applications.length})</h3>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="btn btn--outline btn--sm" type="button" onClick={handleExport}>
                      <Download size={14} /> Export JSON
                    </button>
                    <button className="btn btn--outline btn--sm" type="button" onClick={() => setUnlocked(false)}>
                      Lock Vault
                    </button>
                  </div>
                </div>

                {applications.length === 0 ? (
                  <p style={{ color: 'var(--text-muted)' }}>No applications submitted yet.</p>
                ) : (
                  <div className="grid-2">
                    {applications.map((app) => (
                      <div className="glass-card" key={app._id}>
                        <div>
                          <div className="card-top">
                            <span className="card-tag">{app.role}</span>
                            <span className="tier-price">{app.experience}</span>
                          </div>
                          <h3>{app.name}</h3>
                          <p>
                            Phone: {app.phone} {app.email ? `· ${app.email}` : ''}<br />
                            City: {app.city}
                          </p>
                          <p style={{ marginTop: '0.5rem' }}>{app.note}</p>
                        </div>
                        <a href={app.portfolio} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--cyan-300)', fontSize: '0.86rem' }}>
                          Open Portfolio Link →
                        </a>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
