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
import SectionHeader from '../components/SectionHeader';
import ProjectCard from '../components/ProjectCard';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import LightboxModal from '../components/LightboxModal';

export default function HomePage() {
  const [previewItem, setPreviewItem] = useState(null);

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">
              <span className="live-dot" aria-hidden="true" />
              Fresher MERN Developer · New Delhi
            </span>

            <h1 className="hero-title">
              Clean <span className="text-gradient">MERN Engineering</span> &amp; Digital Growth Studio
            </h1>

            <p className="hero-lead">
              Hi, I’m <strong>Mayank Bhandari</strong> (MCA, 8.4 CGPA) — founder of{' '}
              <strong>{STUDIO_INFO.brand}</strong>. I build fast, Vercel-ready{' '}
              <strong>MERN Stack</strong> &amp; React websites (<strong>₹5,999+</strong>) alongside
              weekly social posts (<strong>₹449+/Wk</strong>), AI Reels (<strong>₹699+/Wk</strong>),
              catalog retouching &amp; SEO schedules.
            </p>

            <div className="hero-cta">
              <Link className="btn btn--gold" to="/projects">
                Explore MERN Projects →
              </Link>
              <Link className="btn btn--outline" to="/services">
                View Pricing &amp; Plans
              </Link>
              <a
                className="btn btn--whatsapp"
                href={buildWhatsAppLink(
                  STUDIO_INFO.waClientNumber,
                  'Hi Mayank! I visited your MERN portfolio & studio site and want to discuss a project.'
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            </div>

            <div className="hero-pillars" aria-label="Core stack and studio highlights">
              <span className="pillar-chip"><span className="dot" />MongoDB · Express · React · Node</span>
              <span className="pillar-chip"><span className="dot" />GitHub &amp; Vercel Ready</span>
              <span className="pillar-chip"><span className="dot" />Websites ₹5,999+</span>
              <span className="pillar-chip"><span className="dot" />Posts ₹449+/Wk</span>
              <span className="pillar-chip"><span className="dot" />AI Reels ₹699+/Wk</span>
            </div>
          </div>

          <aside className="studio-monolith" aria-label="Mayank Bhandari Profile Card">
            <button
              className="hero-preview-frame"
              type="button"
              onClick={() =>
                setPreviewItem({
                  image: '/assets/img/samples/web-landing-sample.jpg',
                  title: 'Responsive MERN & Business Web Architecture',
                  desc: 'Clean dark-slate interfaces engineered with React, Express.js, MongoDB & Vercel.'
                })
              }
            >
              <img
                src="/assets/img/samples/web-landing-sample.jpg"
                alt="Responsive website showcase by Mayank Bhandari"
              />
              <span className="work-zoom-pill">Zoom Preview</span>
            </button>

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
              <li><span>Education</span><strong>{STUDIO_INFO.qualification}</strong></li>
              <li><span>Core Stack</span><strong>MERN · Next.js · TypeScript</strong></li>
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
                <Github size={15} /> GitHub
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
              <span className="trust-value">MERN &amp; Full-Stack</span>
              <span className="trust-label">Clean modular React + Express API</span>
            </div>
          </div>
          <div className="trust-item">
            <div className="icon-box icon-box--gold" aria-hidden="true"><Cpu size={20} /></div>
            <div>
              <span className="trust-value">MCA · 8.4 CGPA</span>
              <span className="trust-label">Fresher · Sparrow Eye &amp; Zidio Lead</span>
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
              <span className="trust-value">Delhi NCR &amp; Remote</span>
              <span className="trust-label">Vercel-hosted fast deployments</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Engineering Projects */}
      <section className="section" id="featured-projects">
        <div className="container">
          <SectionHeader
            eyebrow="Selected Engineering Work"
            gold
            center
            title="Real Full-Stack &amp; MERN Projects"
            subtitle="Production applications built with React, Next.js, Node.js, Express, MongoDB & PostgreSQL — clean code ready for clients and recruiters."
          />

          <div className="grid-2">
            {ENGINEERING_PROJECTS.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onPreview={setPreviewItem}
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

      {/* Website Design & Development Plans */}
      <section className="section section--surface" id="website-plans">
        <div className="container">
          <SectionHeader
            eyebrow="Website Engineering"
            gold
            center
            title="Website Design &amp; Development Plans"
            subtitle="Clean, mobile-responsive websites deployed on GitHub & Vercel with direct WhatsApp and MongoDB/Express lead capture."
          />

          <div className="grid-3">
            {PACKAGE_CATALOG.websitePlans.map((plan) => (
              <article
                key={plan.id}
                className={`web-plan-card ${plan.popular ? 'web-plan-card--popular' : ''}`}
              >
                {plan.popular && <span className="web-plan-badge">Most Popular</span>}
                <div>
                  <div className="card-top">
                    <div className={`icon-box ${plan.popular ? 'icon-box--gold' : ''}`} aria-hidden="true">
                      <Layers size={20} />
                    </div>
                    <span className="card-tag">{plan.tag}</span>
                  </div>
                  <h3>{plan.title}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>{plan.summary}</p>
                  <div className="web-plan-price-row">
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
                  Book {plan.title} →
                </Link>
              </article>
            ))}
          </div>

          <div className="web-plan-note">
            <span>
              <strong>Note:</strong> Domain registration, hosting, and paid ad spend are billed separately as per project requirements. Urgent priority rush (+25%) applicable.
            </span>
            <Link className="btn btn--outline btn--sm" to="/services#bundle-builder">
              Open Bundle Estimator →
            </Link>
          </div>
        </div>
      </section>

      {/* Weekly Creative & Growth Packages */}
      <section className="section" id="weekly-packages">
        <div className="container">
          <SectionHeader
            eyebrow="Weekly Retainers &amp; Brand Sets"
            center
            title="Transparent Weekly Creative &amp; Growth Packages"
            subtitle="Structured 1–2 hours/day per client sprint delivery so founders get consistent quality without agency overhead."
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
      <section className="section section--surface" id="before-after">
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
              ctaTo="/contact?service=Image%20%26%20Product%20Image%20Editing%20%E2%80%94%20Weekly%20Catalog%20Sets&plan=5%20Images%20%2F%20Week%20(%E2%82%B9749%20%2FWeek)"
            />
            <BeforeAfterSlider
              beforeImg="/assets/img/samples/prod-watch-before.jpg"
              afterImg="/assets/img/samples/prod-watch-after.jpg"
              beforeAlt="Raw smartwatch photo before editing"
              afterAlt="Edited smartwatch pure white catalog asset"
              title="Smartwatch Marketplace Polish"
              description="Glare reduction, crisp edge retouching & clean backdrop."
              ctaLabel="Book 10 Images ₹1,349/Wk →"
              ctaTo="/contact?service=Image%20%26%20Product%20Image%20Editing%20%E2%80%94%20Weekly%20Catalog%20Sets&plan=10%20Images%20%2F%20Week%20(%E2%82%B91%2C349%20%2FWeek)"
            />
          </div>
        </div>
      </section>

      {/* Why Clients Work With Us + Process */}
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="How We Work"
            gold
            title="Neat Code. Clear Communication. Fast Delivery."
            subtitle="A practical 4-step sprint workflow built for startups, local brands, and growing businesses."
          />

          <div className="grid-4">
            {[
              { step: '01', title: 'Discovery', desc: 'Pick a weekly package or share your website / MERN project scope via call or WhatsApp.' },
              { step: '02', title: 'Architecture', desc: 'We align on UI layout, brand colors, database schema or weekly content calendar.' },
              { step: '03', title: 'Engineering', desc: 'Clean, modular React & Express code or crisp creative assets built with QA checks.' },
              { step: '04', title: 'Launch on Vercel', desc: 'GitHub push, Vercel deployment, weekly delivery support & responsive revisions.' }
            ].map((item) => (
              <div className="glass-card" key={item.step}>
                <div>
                  <span className="step-badge">{item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section section--surface" id="faq">
        <div className="container">
          <SectionHeader
            eyebrow="Questions &amp; Answers"
            center
            title="Everything Clear Before You Start"
            subtitle="Transparent answers on fresher MERN projects, weekly retainers, urgent rush charges & Vercel deployment."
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
      <section className="section">
        <div className="container">
          <div className="cta-banner">
            <div>
              <span className="eyebrow eyebrow--gold">
                <Sparkles size={13} /> Let’s Build Together
              </span>
              <h2>Ready to Launch Your Website or Weekly Retainer?</h2>
              <p>
                Call <strong>{STUDIO_INFO.phoneCall}</strong>, chat on WhatsApp (<strong>{STUDIO_INFO.waClientDisplay}</strong>), or submit your project brief online.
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
                  'Hi Mayank! I want to discuss a website or digital service package.'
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
    </>
  );
}
