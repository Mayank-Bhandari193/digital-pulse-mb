import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Layers } from 'lucide-react';
import { PACKAGE_CATALOG } from '../../server/data/catalog';
import { STUDIO_INFO, buildWhatsAppLink } from '../data/studioData';
import SectionHeader from '../components/SectionHeader';

const CATEGORIES = [
  { key: 'all', label: 'All Services' },
  { key: 'logos', label: 'Advanced Logos (5/10 Set)' },
  { key: 'creativity', label: '3D Album (5/10/15) & Creative' },
  { key: 'seo', label: 'SEO (₹999+/Wk)' },
  { key: 'reels', label: 'AI Reels (₹799+/Wk)' },
  { key: 'posts', label: 'Posts (₹599+/Wk)' },
  { key: 'catalog', label: 'Catalog Editing' }
];

export default function ServicesPage() {
  const [catalog, setCatalog] = useState(PACKAGE_CATALOG);
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');

  const [selections, setSelections] = useState({
    'logo-sets': 0,
    'photo-album-3d': 0,
    'seo-schedule': 0,
    'ai-reels': 0,
    'graphic-design': 0,
    'product-editing': 0,
    'creative-addons': 0,
    website: 49999
  });
  const [maintenancePlan, setMaintenancePlan] = useState(0);
  const [leadCaptureAddon, setLeadCaptureAddon] = useState(false);
  const [urgent, setUrgent] = useState(false);

  useEffect(() => {
    fetch('/api/packages')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.weeklyPackages) setCatalog(data);
      })
      .catch(() => {});
  }, []);

  const filteredWeekly = useMemo(() => {
    const q = query.trim().toLowerCase();
    return catalog.weeklyPackages.filter((pkg) => {
      const catMatch = category === 'all' || pkg.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = `${pkg.title} ${pkg.description} ${pkg.tiers.map((t) => t.label).join(' ')}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [catalog.weeklyPackages, category, query]);

  const bundleSummary = useMemo(() => {
    const lines = [];
    let recurringWeekly = 0;
    let recurringMonthly = 0;
    let oneTimeBase = 0;

    if (selections.website > 0) {
      const wp = catalog.websitePlans.find((w) => w.price === Number(selections.website));
      if (wp) {
        lines.push({ label: wp.title, value: wp.displayPrice });
        oneTimeBase += wp.price;
      }
    }

    catalog.weeklyPackages.forEach((pkg) => {
      const price = Number(selections[pkg.id] || 0);
      if (price > 0) {
        const tier = pkg.tiers.find((t) => t.price === price);
        lines.push({ label: pkg.title.split('—')[0].trim(), value: tier?.display || `₹${price}` });
        if (pkg.unit === '/Week') recurringWeekly += price;
        else oneTimeBase += price;
      }
    });

    if (maintenancePlan > 0) {
      lines.push({ label: 'Website Maintenance (AMC)', value: `₹${maintenancePlan.toLocaleString('en-IN')} /Mo` });
      recurringMonthly += maintenancePlan;
    }

    if (leadCaptureAddon) {
      lines.push({ label: 'Lead Capture, CRM & Pixel Setup', value: '₹3,500' });
      oneTimeBase += 3500;
    }

    const multiplier = urgent ? 1.25 : 1;
    return {
      lines,
      weeklyTotal: Math.round(recurringWeekly * multiplier),
      monthlyTotal: recurringMonthly,
      oneTimeTotal: Math.round(oneTimeBase * multiplier)
    };
  }, [catalog, selections, maintenancePlan, leadCaptureAddon, urgent]);

  const bundleWaText = useMemo(() => {
    const summaryLines = bundleSummary.lines.map((l) => `• ${l.label}: ${l.value}`).join('\n');
    return `Hi Mayank! I built a project estimate on The Digital Pulse MB:\n${summaryLines || '• Custom Consultation'}\nUrgent (+25%): ${urgent ? 'Yes' : 'No'}\nOne-Time Build/Creative Total: ₹${bundleSummary.oneTimeTotal.toLocaleString('en-IN')}\nWeekly Retainer: ₹${bundleSummary.weeklyTotal.toLocaleString('en-IN')}/Wk\nMonthly Maintenance: ₹${bundleSummary.monthlyTotal.toLocaleString('en-IN')}/Mo\n(Domain & Cloud Hosting billed extra as per requirement)`;
  }, [bundleSummary, urgent]);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>Services &amp; Pricing</span>
          </div>
          <span className="eyebrow">High-Profit Studio Pricing · Competitor Benchmark</span>
          <h1>
            MERN Websites, 3D Flagships &amp; <span className="text-gradient">Advanced Creative Packs</span>
          </h1>
          <p>
            Engineered for client ROI and direct founder accountability — compare our{' '}
            <strong>₹14,999–₹1,00,000 Website Tiers</strong>, <strong>5/10 Advanced Logo Sets</strong>,{' '}
            <strong>5/10/15-Page 3D Photo Albums</strong>, SEO &amp; AI Reels against traditional agency rates.
          </p>
        </div>
      </section>

      {/* 4 Website Tiers */}
      <section className="section" id="website-plans">
        <div className="container">
          <SectionHeader
            eyebrow="Website &amp; Software Engineering"
            gold
            center
            title="Website Design, MERN Stack &amp; 3D Animation Plans"
            subtitle="High-impact builds engineered to convert — domain, hosting, maintenance & lead CRM added per client scope."
          />

          <div className="web-plans-grid">
            {catalog.websitePlans.map((plan) => (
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
        </div>
      </section>

      {/* Competitor Comparison Table */}
      <section className="section section--surface" id="competitor-comparison">
        <div className="container">
          <SectionHeader
            eyebrow="Market Benchmark"
            center
            title="Competitor Agencies vs. The Digital Pulse MB"
            subtitle="What agencies typically charge in the market vs. our direct engineer-led pricing."
          />

          <div className="compare-table-wrap">
            <table className="compare-table">
              <thead>
                <tr>
                  <th>Deliverable / Scope</th>
                  <th>Market Competitors</th>
                  <th>Our Studio Price</th>
                  <th>Client Advantage</th>
                </tr>
              </thead>
              <tbody>
                {catalog.competitorComparison?.map((row) => (
                  <tr key={row.service}>
                    <td><strong>{row.service}</strong></td>
                    <td><span className="competitor-strike">{row.competitor}</span></td>
                    <td><span className="our-price-highlight">{row.ourPrice}</span></td>
                    <td style={{ color: 'var(--text-muted)' }}>{row.advantage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Extra Charges: Maintenance, Hosting & Lead Integration */}
      <section className="section" id="extra-addons">
        <div className="container">
          <SectionHeader
            eyebrow="Extra Charges (According to Client Requirement)"
            gold
            title="Website Maintenance, Hosting &amp; Lead Capture"
            subtitle="Transparent add-ons billed separately only when your project requires ongoing care, cloud resources, or CRM automation."
          />

          <div className="grid-4">
            {catalog.extraCharges?.map((item) => (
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

      {/* Weekly & Brand Packages */}
      <section className="section section--surface" id="weekly-packages">
        <div className="container">
          <SectionHeader
            eyebrow="Advanced Logos · 3D Albums · SEO · AI Reels"
            gold
            title="Creative &amp; Weekly Growth Packages"
            subtitle="Filter by category or search any plan below."
          />

          <div className="filter-bar">
            <input
              className="form-control"
              style={{ maxWidth: '360px' }}
              type="search"
              placeholder="Search (e.g., logo, 5/10/15 album, seo, reel)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search service plans"
            />
            <div className="filter-pills" role="group" aria-label="Filter services">
              {CATEGORIES.map((c) => (
                <button
                  key={c.key}
                  type="button"
                  className={`filter-pill ${category === c.key ? 'is-active' : ''}`}
                  onClick={() => setCategory(c.key)}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {filteredWeekly.length === 0 ? (
            <div className="glass-card" style={{ textAlign: 'center' }}>
              <p>No packages match "{query}". Reset filters to see all services.</p>
              <button
                className="btn btn--outline btn--sm"
                type="button"
                style={{ alignSelf: 'center' }}
                onClick={() => {
                  setCategory('all');
                  setQuery('');
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid-3">
              {filteredWeekly.map((pkg) => (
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
            </div>
          )}
        </div>
      </section>

      {/* Bundle Estimator */}
      <section className="section" id="bundle-builder">
        <div className="container">
          <SectionHeader
            eyebrow="Interactive Estimator"
            gold
            title="Build Your Custom Project &amp; Studio Bundle"
            subtitle="Combine Websites, 3D Flagships, Maintenance, Lead Setup, Advanced Logos, 3D Albums & Weekly Retainers."
          />

          <div className="bundle-layout">
            <div className="bundle-list">
              <div className="bundle-row">
                <div>
                  <h3>Website / MERN / 3D Flagship Build</h3>
                  <p>Domain &amp; cloud hosting billed separately per client requirement</p>
                </div>
                <select
                  className="form-control"
                  style={{ maxWidth: '280px' }}
                  value={selections.website}
                  onChange={(e) =>
                    setSelections((prev) => ({ ...prev, website: Number(e.target.value) }))
                  }
                  aria-label="Website Build Plan"
                >
                  <option value={0}>None (₹0)</option>
                  {catalog.websitePlans.map((w) => (
                    <option key={w.id} value={w.price}>
                      {w.title} — {w.displayPrice}
                    </option>
                  ))}
                </select>
              </div>

              {catalog.weeklyPackages.map((pkg) => (
                <div className="bundle-row" key={pkg.id}>
                  <div>
                    <h3>{pkg.title}</h3>
                    <p>{pkg.note}</p>
                  </div>
                  <select
                    className="form-control"
                    style={{ maxWidth: '280px' }}
                    value={selections[pkg.id] || 0}
                    onChange={(e) =>
                      setSelections((prev) => ({ ...prev, [pkg.id]: Number(e.target.value) }))
                    }
                    aria-label={pkg.title}
                  >
                    <option value={0}>None (₹0)</option>
                    {pkg.tiers.map((t) => (
                      <option key={t.label} value={t.price}>
                        {t.label} — {t.display}
                      </option>
                    ))}
                  </select>
                </div>
              ))}

              <div className="bundle-row">
                <div>
                  <h3>Website Maintenance &amp; Care (Monthly AMC)</h3>
                  <p>Bug fixes, backups, uptime &amp; content updates</p>
                </div>
                <select
                  className="form-control"
                  style={{ maxWidth: '280px' }}
                  value={maintenancePlan}
                  onChange={(e) => setMaintenancePlan(Number(e.target.value))}
                  aria-label="Monthly Maintenance Plan"
                >
                  <option value={0}>None (₹0 /Mo)</option>
                  <option value={2500}>Essential Care — ₹2,500 /Mo</option>
                  <option value={4500}>Growth Care + Updates — ₹4,500 /Mo</option>
                  <option value={6000}>Priority MERN + DB Care — ₹6,000 /Mo</option>
                </select>
              </div>

              <div className="bundle-row">
                <div>
                  <h3>Lead Capture, CRM &amp; Ad Tracking Setup (+₹3,500)</h3>
                  <p>CRM webhook, instant email/WA alerts &amp; Meta/Google conversion pixels</p>
                </div>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem', cursor: 'pointer', color: 'var(--cyan-300)' }}>
                  <input
                    type="checkbox"
                    checked={leadCaptureAddon}
                    onChange={(e) => setLeadCaptureAddon(e.target.checked)}
                    style={{ width: '18px', height: '18px', accentColor: 'var(--cyan-400)' }}
                  />
                  Add Lead / CRM (+₹3,500)
                </label>
              </div>

              <div className="bundle-row">
                <div>
                  <h3>Urgent Priority Delivery (+25% Charge)</h3>
                  <p>Optional expedited turnaround outside standard delivery</p>
                </div>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem', cursor: 'pointer', color: 'var(--gold-300)' }}>
                  <input
                    type="checkbox"
                    checked={urgent}
                    onChange={(e) => setUrgent(e.target.checked)}
                    style={{ width: '18px', height: '18px', accentColor: 'var(--gold-400)' }}
                  />
                  Add +25% Urgent Rush
                </label>
              </div>
            </div>

            <aside className="bundle-summary" aria-label="Selected Bundle Summary">
              <div>
                <span className="eyebrow">Your Custom Estimate</span>
                <h3 style={{ fontSize: '1.3rem', marginTop: '0.65rem' }}>Bundle Summary</h3>
              </div>

              <div>
                {bundleSummary.lines.length === 0 ? (
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                    Select any service on the left to calculate your estimate.
                  </p>
                ) : (
                  bundleSummary.lines.map((line) => (
                    <div className="bundle-line" key={line.label}>
                      <span>{line.label}</span>
                      <strong style={{ color: 'var(--gold-300)', fontFamily: 'var(--font-mono)' }}>{line.value}</strong>
                    </div>
                  ))
                )}
              </div>

              <div>
                <div className="bundle-total-row">
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>One-Time Build &amp; Creative</span>
                  <span className="bundle-total-amount">₹{bundleSummary.oneTimeTotal.toLocaleString('en-IN')}</span>
                </div>
                {bundleSummary.weeklyTotal > 0 && (
                  <div className="bundle-total-row" style={{ marginTop: '0.35rem' }}>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.86rem' }}>+ Weekly Retainers</span>
                    <strong style={{ fontFamily: 'var(--font-mono)', color: 'var(--cyan-300)' }}>
                      ₹{bundleSummary.weeklyTotal.toLocaleString('en-IN')} /Wk
                    </strong>
                  </div>
                )}
                {bundleSummary.monthlyTotal > 0 && (
                  <div className="bundle-total-row" style={{ marginTop: '0.35rem' }}>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.86rem' }}>+ Monthly Maintenance</span>
                    <strong style={{ fontFamily: 'var(--font-mono)', color: 'var(--green-400)' }}>
                      ₹{bundleSummary.monthlyTotal.toLocaleString('en-IN')} /Mo
                    </strong>
                  </div>
                )}
              </div>

              <div style={{ display: 'grid', gap: '0.65rem' }}>
                <a
                  className="btn btn--whatsapp"
                  href={buildWhatsAppLink(STUDIO_INFO.waClientNumber, bundleWaText)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book Bundle on WhatsApp →
                </a>
                <Link
                  className="btn btn--outline btn--sm"
                  to={`/contact?service=${encodeURIComponent('Custom Project / Consultation')}&plan=${encodeURIComponent(
                    bundleSummary.lines.map((l) => `${l.label} (${l.value})`).join(' + ') || 'Custom Bundle'
                  )}`}
                >
                  Pre-fill Contact Form →
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
