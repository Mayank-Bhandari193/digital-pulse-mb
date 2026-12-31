import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Camera, Film, Linkedin, Phone, Video } from 'lucide-react';
import { STUDIO_INFO, buildWhatsAppLink } from '../data/studioData';
import SectionHeader from '../components/SectionHeader';

const CORE_SHOOT_SERVICES = [
  {
    tag: 'Core 01',
    title: 'Corporate & Brand Films',
    desc: 'Visual storytelling designed for businesses, startups, and institutions.',
    icon: Film
  },
  {
    tag: 'Core 02',
    title: 'Event Video Coverage',
    desc: 'Full production for conferences, exhibitions, and TEDx-style events.',
    icon: Video
  },
  {
    tag: 'Core 03',
    title: 'Promotional & Social Media Videos',
    desc: 'Short-form and commercial content tailored for digital platforms.',
    icon: Camera
  },
  {
    tag: 'Core 04',
    title: 'Documentary & Behind-the-Scenes',
    desc: 'Narrative-driven and candid footage documenting key milestones.',
    icon: Film
  }
];

export default function PhotoshootPage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    company: '',
    service: 'Corporate & Brand Films',
    location: '',
    notes: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || form.phone.replace(/\D/g, '').length < 10) {
      setFeedback({ ok: false, msg: 'Please enter your name and a valid 10-digit phone/WhatsApp number.' });
      return;
    }

    setSubmitting(true);
    setFeedback(null);

    try {
      await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          business: form.company,
          service: `Photoshoot: ${form.service}`,
          plan: form.location || 'Custom Shoot Quote',
          message: form.notes,
          source: 'photoshoot-desk'
        })
      });
    } catch {
      // Allow WhatsApp handoff even if offline
    }

    const waMsg = `Hi Vision Yaar / Digital Pulse MB!\nName: ${form.name}\nPhone: ${form.phone}\nCompany/Event: ${form.company || 'N/A'}\nService: ${form.service}\nCity & Date: ${form.location || 'TBD'}\nDetails: ${form.notes || 'Please share availability.'}`;
    const waUrl = buildWhatsAppLink(STUDIO_INFO.waPhotoshootNumber, waMsg);
    setFeedback({
      ok: true,
      msg: `Brief logged for ${form.name}. Opening WhatsApp (${STUDIO_INFO.photoshootDisplay}).`,
      waUrl
    });
    setSubmitting(false);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>Photoshoot &amp; Video Production</span>
          </div>
          <span className="eyebrow">Production Partner · Vision Yaar</span>
          <h1>
            Photoshoot &amp; <span className="text-gradient">Core Video Services</span>
          </h1>
          <p>
            Commercial photography, corporate brand films, event coverage, and documentary storytelling — custom scoped without fixed price cards. Direct desk:{' '}
            <strong>{STUDIO_INFO.photoshootDisplay}</strong>.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.35rem' }}>
            <a className="btn btn--gold btn--sm" href="tel:+919810688624">
              <Phone size={15} /> Call {STUDIO_INFO.photoshootDisplay}
            </a>
            <a
              className="btn btn--whatsapp btn--sm"
              href={buildWhatsAppLink(
                STUDIO_INFO.waPhotoshootNumber,
                'Hi! I would like to discuss a Photoshoot / Video Production requirement.'
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp {STUDIO_INFO.photoshootDisplay}
            </a>
            <a
              className="btn btn--linkedin btn--sm"
              href={STUDIO_INFO.visionYaarLinkedIn}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin size={15} /> Vision Yaar LinkedIn
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Core Services"
            gold
            center
            title="Visual Production &amp; Photography"
            subtitle="Custom shoot planning tailored to your brand, venue, and storytelling needs."
          />

          <div className="grid-2">
            {CORE_SHOOT_SERVICES.map((srv) => {
              const Icon = srv.icon;
              return (
                <article className="glass-card" key={srv.tag}>
                  <div>
                    <div className="card-top">
                      <div className="icon-box" aria-hidden="true"><Icon size={20} /></div>
                      <span className="card-tag">{srv.tag}</span>
                    </div>
                    <h3>{srv.title}</h3>
                    <p>{srv.desc}</p>
                  </div>
                  <a
                    className="btn btn--outline btn--sm"
                    href="#shoot-contact"
                    onClick={() => setForm((prev) => ({ ...prev, service: srv.title }))}
                  >
                    Inquire {srv.title.split(' ')[0]} →
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--surface" id="shoot-contact">
        <div className="container contact-layout">
          <div className="contact-info-stack">
            <div className="contact-card">
              <div className="icon-box"><Phone size={20} /></div>
              <div>
                <h2 style={{ fontSize: '1.15rem', marginBottom: '0.25rem' }}>Direct Production Line</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.4rem' }}>
                  Call or WhatsApp for shoot dates &amp; crew planning.
                </p>
                <a href="tel:+919810688624" style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--gold-300)' }}>
                  {STUDIO_INFO.photoshootDisplay}
                </a>
              </div>
            </div>

            <div className="contact-card">
              <div className="icon-box icon-box--gold"><Linkedin size={20} /></div>
              <div>
                <h2 style={{ fontSize: '1.15rem', marginBottom: '0.25rem' }}>Vision Yaar × Digital Pulse MB</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.6rem' }}>
                  4-step shoot execution: Shoot Brief → Crew &amp; Recce → Production Day → Color &amp; Audio Delivery.
                </p>
                <a
                  className="btn btn--linkedin btn--sm"
                  href={STUDIO_INFO.visionYaarLinkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open Vision Yaar LinkedIn →
                </a>
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            <span className="eyebrow">Shoot Requirement Form</span>
            <h2 style={{ fontSize: '1.6rem', margin: '0.75rem 0 0.4rem' }}>Request Custom Shoot Availability</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginBottom: '1.1rem' }}>
              Saves to our Express API and formats directly into WhatsApp ({STUDIO_INFO.photoshootDisplay}).
            </p>

            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="shoot-name">Your Name *</label>
                  <input
                    id="shoot-name"
                    className="form-control"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g., Rohan Mehta"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="shoot-phone">Phone / WhatsApp *</label>
                  <input
                    id="shoot-phone"
                    className="form-control"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="e.g., 98XXXXXXXX"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="shoot-company">Brand / Event</label>
                  <input
                    id="shoot-company"
                    className="form-control"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder="e.g., Apex Summit"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="shoot-service">Core Service *</label>
                  <select
                    id="shoot-service"
                    className="form-control"
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                  >
                    <option value="Corporate & Brand Films">Corporate &amp; Brand Films</option>
                    <option value="Event Video Coverage">Event Video Coverage</option>
                    <option value="Promotional & Social Media Videos">Promotional &amp; Social Media Videos</option>
                    <option value="Documentary & Behind-the-Scenes">Documentary &amp; Behind-the-Scenes</option>
                    <option value="Commercial & Product Photoshoot">Commercial &amp; Product Photoshoot</option>
                  </select>
                </div>
                <div className="form-group form-group--full">
                  <label htmlFor="shoot-location">City / Venue &amp; Preferred Date</label>
                  <input
                    id="shoot-location"
                    className="form-control"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    placeholder="e.g., Delhi NCR · 15 Jan 2027"
                  />
                </div>
                <div className="form-group form-group--full">
                  <label htmlFor="shoot-notes">Shoot Details</label>
                  <textarea
                    id="shoot-notes"
                    className="form-control"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Event scale, deliverables, or visual references..."
                  />
                </div>
                <div className="form-group form-group--full">
                  <button className="btn btn--whatsapp" type="submit" disabled={submitting} style={{ width: '100%' }}>
                    {submitting ? 'Sending...' : `Send Brief to ${STUDIO_INFO.photoshootDisplay} →`}
                  </button>
                </div>
              </div>
            </form>

            {feedback && (
              <div className={`form-feedback ${feedback.ok ? 'form-feedback--success' : 'form-feedback--error'}`}>
                <p>{feedback.msg}</p>
                {feedback.waUrl && (
                  <a
                    href={feedback.waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'var(--cyan-300)', textDecoration: 'underline' }}
                  >
                    Open WhatsApp Manually
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
