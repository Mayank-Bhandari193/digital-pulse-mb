import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Layers } from 'lucide-react';
import { PACKAGE_CATALOG } from '../../server/data/catalog';
import { STUDIO_INFO, buildWhatsAppLink } from '../data/studioData';
import SectionHeader from '../components/SectionHeader';

const CATEGORIES = [
  { key: 'all', label: 'All Services' },
  { key: 'posts', label: 'Posts (₹449+)' },
  { key: 'reels', label: 'AI Reels (₹699+)' },
  { key: 'catalog', label: 'Catalog Editing' },
  { key: 'seo', label: 'SEO & Schedule' },
  { key: 'logos', label: 'Logo Sets' }
];

export default function ServicesPage() {
  const [catalog, setCatalog] = useState(PACKAGE_CATALOG);
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');

  // Bundle builder state
  const [selections, setSelections] = useState({
    'graphic-design': 449,
    'ai-reels': 0,
    'product-editing': 0,
    'seo-schedule': 0,
    'logo-sets': 0,
    website: 0
  });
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
    let weeklyBase = 0;
    let oneTimeBase = 0;

    catalog.weeklyPackages.forEach((pkg) => {
      const price = Number(selections[pkg.id] || 0);
      if (price > 0) {
        const tier = pkg.tiers.find((t) => t.price === price);
        lines.push({ label: pkg.title.split('—')[0].trim(), value: tier?.display || `₹${price}` });
        if (pkg.unit === '/Week') weeklyBase += price;
        else oneTimeBase += price;
      }
    });

    if (selections.website > 0) {
      const wp = catalog.websitePlans.find((w) => w.price === Number(selections.website));
      if (wp) {
        lines.push({ label: wp.title, value: wp.displayPrice });
        oneTimeBase += wp.price;
      }
    }

    const multiplier = urgent ? 1.25 : 1;
    return {
      lines,
      weeklyTotal: Math.round(weeklyBase * multiplier),
      oneTimeTotal: Math.round(oneTimeBase * multiplier)
    };
  }, [catalog, selections, urgent]);

  const bundleWaText = useMemo(() => {
    const summaryLines = bundleSummary.lines.map((l) => `• ${l.label}: ${l.value}`).join('\n');
    return `Hi Mayank! I built a custom bundle on The Digital Pulse MB:\n${summaryLines || '• Custom Consultation'}\nUrgent (+25%): ${urgent ? 'Yes' : 'No'}\nWeekly Total: ₹${bundleSummary.weeklyTotal.toLocaleString('en-IN')}\nOne-Time Website/Logo Total: ₹${bundleSummary.oneTimeTotal.toLocaleString('en-IN')}`;
  }, [bundleSummary, urgent]);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>Services &amp; Pricing</span>
          </div>
          <span className="eyebrow">Transparent Studio Plans</span>
          <h1>
            MERN Websites &amp; <span className="text-gradient">Weekly Growth Packages</span>
          </h1>
          <p>
            Executed on a focused <strong>1–2 hours/day per client</strong> sprint model — clean pricing across Weekly Posts, AI Reels, Product Editing, SEO Schedules, Logo Sets &amp; Responsive Websites.
          </p>
        </div>
      </section>

      <section className="section" id="weekly-packages">
        <div className="container">
          <SectionHeader
            eyebrow="5 Core Packages"
            gold
            title="Weekly Retainers &amp; Brand Sets"
            subtitle="Filter by category or search any plan below."
          />

          <div className="filter-bar">
            <input
              className="form-control"
              style={{ maxWidth: '360px' }}
              type="search"
              placeholder="Search plans (e.g., 449 post, AI reel, logo, SEO)..."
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

      <section className="section section--surface" id="website-plans">
        <div className="container">
          <SectionHeader
            eyebrow="Website Engineering"
            gold
            center
            title="Website Design &amp; MERN Development"
            subtitle="Fast, mobile-first builds deployed to Vercel with clean React/HTML code and SEO setup."
          />

          <div className="grid-3">
            {catalog.websitePlans.map((plan) => (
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
        </div>
      </section>

      <section className="section" id="bundle-builder">
        <div className="container">
          <SectionHeader
            eyebrow="Interactive Estimator"
            gold
            title="Build Your Custom Weekly Bundle"
            subtitle="Combine weekly retainers and one-time website/logo builds to get instant pricing."
          />

          <div className="bundle-layout">
            <div className="bundle-list">
              {catalog.weeklyPackages.map((pkg) => (
                <div className="bundle-row" key={pkg.id}>
                  <div>
                    <h3>{pkg.title}</h3>
                    <p>{pkg.note}</p>
                  </div>
                  <select
                    className="form-control"
                    style={{ maxWidth: '250px' }}
                    value={selections[pkg.id]}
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
                  <h3>Website Design &amp; MERN Build (One-Time)</h3>
                  <p>Domain registration &amp; hosting billed separately</p>
                </div>
                <select
                  className="form-control"
                  style={{ maxWidth: '250px' }}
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

              <div className="bundle-row">
                <div>
                  <h3>Urgent Priority Delivery (+25% Charge)</h3>
                  <p>Optional expedited turnaround outside standard weekly sprints</p>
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
                <span className="eyebrow">Your Custom Plan</span>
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
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Weekly Retainer</span>
                  <span className="bundle-total-amount">₹{bundleSummary.weeklyTotal.toLocaleString('en-IN')}</span>
                </div>
                {bundleSummary.oneTimeTotal > 0 && (
                  <div className="bundle-total-row" style={{ marginTop: '0.35rem' }}>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.86rem' }}>+ One-Time Website / Logo</span>
                    <strong style={{ fontFamily: 'var(--font-mono)', color: 'var(--cyan-300)' }}>
                      ₹{bundleSummary.oneTimeTotal.toLocaleString('en-IN')}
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
