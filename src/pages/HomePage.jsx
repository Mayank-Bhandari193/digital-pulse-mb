import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  Code2,
  Cpu,
  Github,
  Globe,
  Layers,
  Linkedin,
  MessageSquare,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { PACKAGE_CATALOG } from '../../server/data/catalog';
import {
  ENGINEERING_PROJECTS,
  HOME_FAQS,
  STUDIO_INFO,
  buildWhatsAppLink
} from '../data/studioData';
import Hero3DCanvas from '../components/Hero3DCanvas';
import Interactive3DCube from '../components/Interactive3DCube';
import PhotoAlbum3D from '../components/PhotoAlbum3D';
import SectionHeader from '../components/SectionHeader';
import ProjectCard from '../components/ProjectCard';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import LightboxModal from '../components/LightboxModal';
import CodeAccessModal from '../components/CodeAccessModal';

export default function HomePage() {
  const [previewItem, setPreviewItem] = useState(null);
  const [codeProject, setCodeProject] = useState(null);
  const [unlockedRepos, setUnlockedRepos] = useState(null);

  const handleRequestCode = (project) => {
    if (unlockedRepos?.[project.id]) {
      window.open(unlockedRepos[project.id], '_blank', 'noopener,noreferrer');
      return;
    }
    setCodeProject(project);
  };

  return (
    <>
      {/* Hero with 3D Canvas */}
      <section className="hero">
        <Hero3DCanvas />
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">
              <span className="live-dot" aria-hidden="true" />
              3D Web &amp; Advanced MERN Studio · New Delhi
            </span>

            <h1 className="hero-title">
              Interactive <span className="text-gradient">3D Animation Websites</span> &amp; MERN Engineering
            </h1>

            <p className="hero-lead">
              Hi, I’m <strong>Mayank Bhandari</strong> (MCA, Full-Stack &amp; 3D Creative Lead) — founder of{' '}
              <strong>{STUDIO_INFO.brand}</strong>. We engineer flagship{' '}
              <strong>3D Animation Websites (₹1,00,000)</strong>,{' '}
              <strong>Advanced MERN Web Apps (₹49,999+)</strong>,{' '}
              <strong>Business Sites (₹14,999+)</strong>,{' '}
              <strong>5/10/15-Page 3D Photo Albums (₹2,499+)</strong> &amp;{' '}
              <strong>Advanced Logo Sets (₹3,999+)</strong>.
            </p>

            <div className="hero-cta">
              <Link className="btn btn--gold" to="/services#website-plans">
                Explore Plans &amp; Competitor Rates →
              </Link>
              <Link className="btn btn--outline" to="/projects">
                View Projects &amp; 3D Album
              </Link>
              <a
                className="btn btn--whatsapp"
                href={buildWhatsAppLink(
                  STUDIO_INFO.waClientNumber,
                  'Hi Mayank! I visited The Digital Pulse MB and want to discuss a website or creative project.'
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            </div>

            <div className="hero-pillars" aria-label="Core stack and studio highlights">
              <span className="pillar-chip"><span className="dot" />3D Websites ₹1,00,000</span>
              <span className="pillar-chip"><span className="dot" />MERN Stack ₹49,999+</span>
              <span className="pillar-chip"><span className="dot" />3D Album 5/10/15 Pg</span>
              <span className="pillar-chip"><span className="dot" />Advanced Logos 5/10 Set</span>
              <span className="pillar-chip"><span className="dot" />SEO &amp; AI Reels</span>
            </div>
          </div>

          <aside className="studio-monolith" aria-label="Mayank Bhandari 3D Studio Card">
            <button
              className="hero-preview-frame"
              type="button"
              onClick={() =>
                setPreviewItem({
                  image: '/assets/img/studio/studio-3d-website.jpg',
                  title: 'Flagship 3D & MERN Web Architecture',
                  desc: 'Custom 3D interactive hero scenes, MERN backend APIs & high-conversion layouts.'
                })
              }
            >
              <img
                src="/assets/img/studio/studio-3d-website.jpg"
                alt="Interactive 3D studio website showcase by The Digital Pulse MB"
              />
              <span className="work-zoom-pill">Zoom Preview</span>
            </button>

            <Interactive3DCube />

            <div className="monolith-top">
              <span className="monolith-avatar">
                <img src="/assets/img/logo-mb.jpg" alt="Mayank Bhandari" />
              </span>
              <div>
                <strong style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: '1.1rem' }}>
                  {STUDIO_INFO.founder}
                </strong>
                <span style={{ fontSize: '0.84rem', color: 'var(--cyan-300)' }}>
                  {STUDIO_INFO.roleTitle}
                </span>
              </div>
            </div>

            <ul className="monolith-list">
              <li><span>Qualification</span><strong>{STUDIO_INFO.qualification}</strong></li>
              <li><span>Core Stack</span><strong>MERN · Next.js · 3D Motion</strong></li>
              <li><span>Call Desk</span><strong>{STUDIO_INFO.phoneCall}</strong></li>
              <li><span>WhatsApp</span><strong>{STUDIO_INFO.waClientDisplay}</strong></li>
            </ul>

            <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
              <a
                className="btn btn--outline btn--sm"
                style={{ flex: 1 }}
                href={STUDIO_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={15} /> GitHub Profile
              </a>
              <a
                className="btn btn--linkedin btn--sm"
                style={{ flex: 1 }}
                href={STUDIO_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin size={15} /> LinkedIn
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* Capability Strip */}
      <section className="trust-strip" aria-label="Studio & Developer Highlights">
        <div className="container trust-grid">
          <div className="trust-item">
            <div className="icon-box" aria-hidden="true"><Code2 size={20} /></div>
            <div>
              <span className="trust-value">3D &amp; MERN Stack</span>
              <span className="trust-label">MongoDB · Express · React · Node</span>
            </div>
          </div>
          <div className="trust-item">
            <div className="icon-box icon-box--gold" aria-hidden="true"><Cpu size={20} /></div>
            <div>
              <span className="trust-value">MCA · Full-Stack Lead</span>
              <span className="trust-label">Sparrow Eye &amp; Zidio Team Lead</span>
            </div>
          </div>
          <div className="trust-item">
            <div className="icon-box" aria-hidden="true"><MessageSquare size={20} /></div>
            <div>
              <span className="trust-value">Direct Call &amp; WA</span>
              <span className="trust-label">9818939914 · WA 9354745077</span>
            </div>
          </div>
          <div className="trust-item">
            <div className="icon-box icon-box--gold" aria-hidden="true"><Globe size={20} /></div>
            <div>
              <span className="trust-value">35–50% Below Agencies</span>
              <span className="trust-label">Direct engineer pricing + Vercel</span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 3D Digital Photo Album Demo */}
      <section className="section" id="photo-album-3d">
        <div className="container">
          <SectionHeader
            eyebrow="Interactive 3D Photo Album (5 / 10 / 15 Pages)"
            gold
            center
            title="Live 3D Digital Photo Album Experience"
            subtitle="Flip through pages in 3D space. Order a 5-Page (₹2,499), 10-Page (₹4,499), or 15-Page (₹6,999) 3D Album with QR code & music."
          />

          <PhotoAlbum3D onInspect={setPreviewItem} />
        </div>
      </section>

      {/* High-Profit Website & 3D Flagship Plans */}
      <section className="section section--surface" id="website-plans">
        <div className="container">
          <SectionHeader
            eyebrow="Website &amp; MERN Engineering"
            gold
            center
            title="High-Value Website &amp; ₹1L Flagship 3D Plans"
            subtitle="Compare against typical market agency rates — engineered for maximum ROI, speed, and client trust."
          />

          <div className="web-plans-grid">
            {PACKAGE_CATALOG.websitePlans.map((plan) => (
              <article
                key={plan.id}
                className={`web-plan-card ${plan.popular ? 'web-plan-card--popular' : ''}`}
              >
                {plan.popular && <span className="web-plan-badge">Flagship 3D</span>}
                <div>
                  <div className="card-top">
                    <div className={`icon-box ${plan.popular ? 'icon-box--gold' : ''}`} aria-hidden="true">
                      <Layers size={20} />
                    </div>
                    <span className="card-tag">{plan.tag}</span>
                  </div>
                  <h3>{plan.title}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>{plan.summary}</p>
                  <div style={{ marginTop: '0.85rem' }}>
                    <span className="competitor-strike">Agency Rate: {plan.competitorPrice}</span>
                  </div>
                  <div className="web-plan-price-row" style={{ marginTop: '0.2rem' }}>
                    <span className="web-plan-price">{plan.displayPrice}</span>
                    <span className="web-plan-cycle">{plan.cycle}</span>
                  </div>
                  <ul className="check-list">
                    {plan.features.map((feat) => (
                      <li key={feat}>
                        <Check size={16} aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  className={`btn ${plan.popular ? 'btn--gold' : 'btn--outline'}`}
                  to={`/contact?service=${encodeURIComponent('Website Design, GMB & SEO Setup')}&plan=${encodeURIComponent(`${plan.title} (${plan.displayPrice})`)}`}
                >
                  Book {plan.title.split('(')[0].trim()} →
                </Link>
              </article>
            ))}
          </div>

          <div className="web-plan-note">
            <span>
              <strong>Extra Add-Ons (As Per Client Requirement):</strong> Website Maintenance (₹2,500–₹6,000/Mo), Domain &amp; Cloud Hosting, and Lead Capture/CRM/Ad Tracking (₹3,500+) are billed separately.
            </span>
            <Link className="btn btn--outline btn--sm" to="/services#competitor-comparison">
              See Competitor Comparison →
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Engineering Projects with Locked View Code */}
      <section className="section" id="featured-projects">
        <div className="container">
          <SectionHeader
            eyebrow="Selected Engineering Work · Protected Source"
            center
            title="Real Full-Stack &amp; MERN Projects"
            subtitle="Inspect UI previews freely; source repositories are passcode-locked for client & IP protection."
          />

          <div className="grid-2">
            {ENGINEERING_PROJECTS.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onPreview={setPreviewItem}
                onRequestCode={handleRequestCode}
                isCodeUnlocked={Boolean(unlockedRepos?.[project.id])}
              />
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <Link className="btn btn--outline" to="/projects">
              View All Projects &amp; Design Samples →
            </Link>
          </div>
        </div>
      </section>

      {/* Advanced Logo Sets, 3D Photo Albums, SEO & AI Reels */}
      <section className="section section--surface" id="weekly-packages">
        <div className="container">
          <SectionHeader
            eyebrow="Advanced Logos · 3D Albums · SEO · AI Reels"
            gold
            center
            title="Profitable Creative &amp; Growth Packages"
            subtitle="High-craft branding, 5/10/15-page 3D Photo Albums, keyword SEO & AI Reels priced transparently."
          />

          <div className="grid-3">
            {PACKAGE_CATALOG.weeklyPackages.map((pkg) => (
              <article className="glass-card" key={pkg.id}>
                <div>
                  <div className="card-top">
                    <span className="card-tag">{pkg.tag}</span>
                    <span className="tier-price">₹{pkg.startingPrice.toLocaleString('en-IN')}+ {pkg.unit}</span>
                  </div>
                  <h3>{pkg.title}</h3>
                  <p>{pkg.description}</p>
                  <div className="pricing-tiers">
                    {pkg.tiers.map((tier) => (
                      <div className="tier-row" key={tier.label}>
                        <span>{tier.label}</span>
                        <span className="tier-price">{tier.display}</span>
                      </div>
                    ))}
                  </div>
                  <p className="service-note">{pkg.note}</p>
                </div>

                <Link
                  className="btn btn--gold btn--sm"
                  to={`/contact?service=${encodeURIComponent(pkg.title)}&plan=${encodeURIComponent(`${pkg.tiers[0].label} (${pkg.tiers[0].display})`)}`}
                >
                  Book Plan →
                </Link>
              </article>
            ))}

            <article className="glass-card glass-card--featured">
              <div>
                <div className="card-top">
                  <span className="card-tag">Production Partner</span>
                  <span className="tier-price">{STUDIO_INFO.photoshootDisplay}</span>
                </div>
                <h3>Photoshoot &amp; Brand Films</h3>
                <p>
                  Corporate &amp; Brand Films, Event Video Coverage, Promotional &amp; Documentary Shoots with Vision Yaar — custom scoped without fixed price cards.
                </p>
              </div>
              <Link className="btn btn--gold btn--sm" to="/photoshoot">
                Open Photoshoot Desk →
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* Before / After Product Editing */}
      <section className="section" id="before-after">
        <div className="container">
          <SectionHeader
            eyebrow="Interactive Comparison"
            center
            title="Product Image Editing — Before &amp; After"
            subtitle="Drag either slider to inspect raw product shots transformed into clean marketplace-ready catalog assets (₹749+/Wk)."
          />

          <div className="grid-2">
            <BeforeAfterSlider
              beforeImg="/assets/img/samples/prod-headphones-before.jpg"
              afterImg="/assets/img/samples/prod-headphones-after.jpg"
              beforeAlt="Raw headphones photo before editing"
              afterAlt="Edited headphones studio cutout"
              title="Studio Headphones Cleanup"
              description="Background removal, natural floor shadow & color balancing."
              ctaLabel="Book 5 Images ₹749/Wk →"
              ctaTo="/contact?service=Image%20%26%20Product%20Editing%20%E2%80%94%20Weekly%20Catalog%20Sets&plan=5%20Images%20%2F%20Week%20(%E2%82%B9749%20%2FWeek)"
            />
            <BeforeAfterSlider
              beforeImg="/assets/img/samples/prod-watch-before.jpg"
              afterImg="/assets/img/samples/prod-watch-after.jpg"
              beforeAlt="Raw smartwatch photo before editing"
              afterAlt="Edited smartwatch pure white catalog asset"
              title="Smartwatch Marketplace Polish"
              description="Glare reduction, crisp edge retouching & clean backdrop."
              ctaLabel="Book 10 Images ₹1,349/Wk →"
              ctaTo="/contact?service=Image%20%26%20Product%20Editing%20%E2%80%94%20Weekly%20Catalog%20Sets&plan=10%20Images%20%2F%20Week%20(%E2%82%B91%2C349%20%2FWeek)"
            />
          </div>
        </div>
      </section>

      {/* Extra Charges: Maintenance, Hosting & Lead Automation */}
      <section className="section section--surface" id="extra-addons">
        <div className="container">
          <SectionHeader
            eyebrow="Add-On Infrastructure (Extra As Required)"
            gold
            title="Website Maintenance, Hosting &amp; Lead Capture"
            subtitle="Clear add-on pricing scaled strictly to your business requirements — zero hidden costs."
          />

          <div className="grid-4">
            {PACKAGE_CATALOG.extraCharges.map((item) => (
              <div className="glass-card" key={item.title}>
                <div>
                  <span className="step-badge">{item.price}</span>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section" id="faq">
        <div className="container">
          <SectionHeader
            eyebrow="Questions &amp; Answers"
            center
            title="Everything Clear Before You Start"
            subtitle="Transparent answers on our ₹1,00,000 3D Website, ₹49,999 MERN Web App, Maintenance & Locked Source Code."
          />

          <div className="faq-grid">
            {HOME_FAQS.map((faq, idx) => (
              <details className="faq-item" key={faq.q} open={idx === 0}>
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cta-banner">
            <div>
              <span className="eyebrow eyebrow--gold">
                <Sparkles size={13} /> Let’s Build Together
              </span>
              <h2>Ready for Your 3D Website, MERN App or Photo Album?</h2>
              <p>
                Call <strong>{STUDIO_INFO.phoneCall}</strong>, chat on WhatsApp (<strong>{STUDIO_INFO.waClientDisplay}</strong>), or book online.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <Link className="btn btn--gold" to="/contact">
                <ShieldCheck size={16} /> Book a Plan →
              </Link>
              <a
                className="btn btn--whatsapp"
                href={buildWhatsAppLink(
                  STUDIO_INFO.waClientNumber,
                  'Hi Mayank! I want to discuss a 3D website, MERN build, photo album, or logo set.'
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <LightboxModal item={previewItem} onClose={() => setPreviewItem(null)} />
      <CodeAccessModal
        project={codeProject}
        unlockedRepos={unlockedRepos}
        onUnlockSuccess={(repos) => setUnlockedRepos(repos)}
        onClose={() => setCodeProject(null)}
      />
    </>
  );
}
