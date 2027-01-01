import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Linkedin, Mail, MessageCircle, Phone } from 'lucide-react';
import { STUDIO_INFO, buildWhatsAppLink } from '../data/studioData';

const QUICK_CHIPS = [
  { service: 'Website Design, GMB & SEO Setup', plan: '3D Animation Website (₹1,00,000)', label: '3D Website ₹1,00,000' },
  { service: 'Interactive 3D Digital Photo Album', plan: 'Essential Album (25 Photos · 3D Flip) (₹2,499 /Album)', label: '3D Photo Album ₹2,499' },
  { service: 'Creative Add-Ons — E-Invites, QR Menu & Lookbooks', plan: 'Digital E-Invite / Motion Card (₹999 /Invite)', label: 'E-Invite ₹999' },
  { service: 'Creative Add-Ons — E-Invites, QR Menu & Lookbooks', plan: 'Smart QR Digital Menu / Bio Card (₹1,999 /Set)', label: 'QR Menu ₹1,999' },
  { service: 'Website Design, GMB & SEO Setup', plan: '1 Page Website (₹5,999)', label: '1 Page Web ₹5,999' },
  { service: 'Website Design, GMB & SEO Setup', plan: '3 Page Website (₹8,499)', label: '3 Page Web ₹8,499' },
  { service: 'Website Design, GMB & SEO Setup', plan: '5 Page Dynamic MERN Website (₹11,499)', label: '5 Page MERN ₹11,499' },
  { service: 'Graphic Design — Weekly Social Media Posts', plan: '3 Posts / Week (₹449 /Week)', label: '3 Posts ₹449/Wk' },
  { service: 'AI Reels & 3D Motion Shorts — Weekly Retainers', plan: '1 AI Reel / Week (₹699 /Week)', label: '1 AI Reel ₹699/Wk' }
];

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    business: '',
    service: searchParams.get('service') || '',
    plan: searchParams.get('plan') || '',
    urgent: false,
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    const svc = searchParams.get('service');
    const pln = searchParams.get('plan');
    if (svc || pln) {
      setForm((prev) => ({
        ...prev,
        service: svc || prev.service,
        plan: pln || prev.plan
      }));
    }
  }, [searchParams]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || form.phone.replace(/\D/g, '').length < 10 || !form.service) {
      setFeedback({
        ok: false,
        msg: 'Please enter your name, a valid 10-digit phone/WhatsApp number, and choose a service.'
      });
      return;
    }

    setSubmitting(true);
    setFeedback(null);

    let storageLabel = 'whatsapp-handoff';
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (res.ok) storageLabel = data.storage;
    } catch {
      // Proceed cleanly to WhatsApp handoff if API is unreachable
    }

    const waMsg = `Hi Mayank! New Project Brief (${STUDIO_INFO.brand}):\nName: ${form.name}\nPhone: ${form.phone}\nBusiness: ${form.business || 'N/A'}\nService: ${form.service}\nPlan: ${form.plan || 'Custom'}\nUrgent (+25%): ${form.urgent ? 'Yes' : 'No'}\nDetails: ${form.message || 'Please share next steps.'}`;
    const waUrl = buildWhatsAppLink(STUDIO_INFO.waClientNumber, waMsg);

    setFeedback({
      ok: true,
      msg: `Thank you, ${form.name}! Your brief is saved (${storageLabel}) and ready in WhatsApp (${STUDIO_INFO.waClientDisplay}).`,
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
            <Link to="/">Home</Link> <span>/</span> <span>Contact</span>
          </div>
          <span className="eyebrow">Direct Studio Line</span>
          <h1>
            Let’s <span className="text-gradient">Grow Together</span>
          </h1>
          <p>
            Call <strong>{STUDIO_INFO.founder}</strong> at <strong>{STUDIO_INFO.phoneCall}</strong>, message on WhatsApp (<strong>{STUDIO_INFO.waClientDisplay}</strong>), tap any quick plan chip, or submit your brief directly to our MERN backend.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-layout">
          <div className="contact-info-stack">
            <div className="contact-card">
              <div className="icon-box"><Phone size={20} /></div>
              <div>
                <h2 style={{ fontSize: '1.12rem', marginBottom: '0.2rem' }}>Call Directly</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: '0.4rem' }}>Speak directly with Mayank Bhandari.</p>
                <a href="tel:+919818939914" style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--gold-300)' }}>
                  {STUDIO_INFO.phoneCall}
                </a>
              </div>
            </div>

            <div className="contact-card">
              <div className="icon-box" style={{ background: 'rgba(34,197,94,0.14)', borderColor: 'rgba(74,222,128,0.35)', color: '#4ade80' }}>
                <MessageCircle size={20} />
              </div>
              <div>
                <h2 style={{ fontSize: '1.12rem', marginBottom: '0.2rem' }}>WhatsApp Desk</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: '0.6rem' }}>
                  Book 3D Websites (₹1,00,000), 3D Photo Albums (₹2,499+), or weekly creative packs.
                </p>
                <a
                  className="btn btn--whatsapp btn--sm"
                  href={buildWhatsAppLink(STUDIO_INFO.waClientNumber, 'Hi Mayank! I want to book a service package.')}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Message 9354745077
                </a>
              </div>
            </div>

            <div className="contact-card">
              <div className="icon-box"><Mail size={20} /></div>
              <div>
                <h2 style={{ fontSize: '1.12rem', marginBottom: '0.2rem' }}>Email Directly</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: '0.4rem' }}>For project specs &amp; collaborations.</p>
                <a href={`mailto:${STUDIO_INFO.email}`} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.88rem', color: 'var(--cyan-300)', wordBreak: 'break-all' }}>
                  {STUDIO_INFO.email}
                </a>
              </div>
            </div>

            <div className="contact-card">
              <div className="icon-box icon-box--gold"><Linkedin size={20} /></div>
              <div>
                <h2 style={{ fontSize: '1.12rem', marginBottom: '0.2rem' }}>LinkedIn &amp; Studio Base</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: '0.6rem' }}>{STUDIO_INFO.location} · Serving clients worldwide.</p>
                <a className="btn btn--linkedin btn--sm" href={STUDIO_INFO.linkedinUrl} target="_blank" rel="noopener noreferrer">
                  Open LinkedIn Profile →
                </a>
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            <span className="eyebrow eyebrow--gold">Book a Service Plan</span>
            <h2 style={{ fontSize: '1.6rem', margin: '0.75rem 0 0.4rem' }}>Quick 3D Web, Album &amp; Studio Booking</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.95rem' }}>
              Tap a quick chip to select a plan, save via Express/MongoDB API, and open WhatsApp.
            </p>

            <div className="quick-chips" aria-label="Quick Plan Selection">
              {QUICK_CHIPS.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  className={`quick-chip ${form.plan === chip.plan ? 'is-active' : ''}`}
                  onClick={() => setForm((prev) => ({ ...prev, service: chip.service, plan: chip.plan }))}
                >
                  {chip.label}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="name">Your Name *</label>
                  <input
                    id="name"
                    className="form-control"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g., Rahul Sharma"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone / WhatsApp *</label>
                  <input
                    id="phone"
                    className="form-control"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="e.g., 98XXXXXXXX"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="business">Business / Brand Name</label>
                  <input
                    id="business"
                    className="form-control"
                    value={form.business}
                    onChange={(e) => setForm({ ...form, business: e.target.value })}
                    placeholder="e.g., Apex Studio"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="service">Service Category *</label>
                  <select
                    id="service"
                    className="form-control"
                    required
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                  >
                    <option value="">Choose a service...</option>
                    <option value="Website Design, GMB & SEO Setup">3D Website (₹1,00,000) / MERN Websites (₹5,999–₹11,499)</option>
                    <option value="Interactive 3D Digital Photo Album">Interactive 3D Digital Photo Album (₹2,499–₹8,999)</option>
                    <option value="Creative Add-Ons — E-Invites, QR Menu & Lookbooks">Creative Add-Ons — E-Invites, QR Menu &amp; Lookbooks (₹999+)</option>
                    <option value="Graphic Design — Weekly Social Media Posts">Graphic Design — Weekly Posts (₹449–₹899/Wk)</option>
                    <option value="AI Reels & 3D Motion Shorts — Weekly Retainers">AI Reels &amp; 3D Motion Shorts (₹699–₹1,899/Wk)</option>
                    <option value="Image & Product Image Editing — Weekly Catalog Sets">Product Image Editing (₹749–₹1,899/Wk)</option>
                    <option value="Content SEO & Weekly Schedule — Title, Description & Hashtags">Content SEO &amp; Weekly Schedule (₹849–₹1,849/Wk)</option>
                    <option value="Logo Sets (10 / 20 / 30 Concept Set)">Logo Sets (₹1,499–₹3,199)</option>
                    <option value="Custom Project / Consultation">Custom Project / Consultation</option>
                  </select>
                </div>

                <div className="form-group form-group--full">
                  <label htmlFor="plan">Selected Plan / Tier</label>
                  <input
                    id="plan"
                    className="form-control"
                    value={form.plan}
                    onChange={(e) => setForm({ ...form, plan: e.target.value })}
                    placeholder="e.g., 3D Animation Website (₹1,00,000) or 3D Photo Album (₹2,499)"
                  />
                </div>

                <div className="form-group form-group--full">
                  <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem', cursor: 'pointer', color: 'var(--gold-300)' }}>
                    <input
                      type="checkbox"
                      checked={form.urgent}
                      onChange={(e) => setForm({ ...form, urgent: e.target.checked })}
                      style={{ width: '17px', height: '17px', accentColor: 'var(--gold-400)' }}
                    />
                    Urgent Priority Delivery (+25% rush surcharge applicable)
                  </label>
                </div>

                <div className="form-group form-group--full">
                  <label htmlFor="message">Project Details</label>
                  <textarea
                    id="message"
                    className="form-control"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share your goals, photo count, 3D animations, or custom requirements..."
                  />
                </div>

                <div className="form-group form-group--full">
                  <button className="btn btn--gold" type="submit" disabled={submitting} style={{ width: '100%' }}>
                    {submitting ? 'Saving & Launching WhatsApp...' : 'Submit Brief & Open WhatsApp →'}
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
                    Open WhatsApp Manually ({STUDIO_INFO.waClientDisplay}) →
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
