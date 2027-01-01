import { Link } from 'react-router-dom';
import { Award, Briefcase, Github, GraduationCap, Linkedin } from 'lucide-react';
import {
  EXPERIENCE_TIMELINE,
  STUDIO_INFO,
  TECH_STACK_GROUPS,
  buildWhatsAppLink
} from '../data/studioData';
import SectionHeader from '../components/SectionHeader';

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>About Mayank</span>
          </div>
          <span className="eyebrow">Founder &amp; Software Engineer</span>
          <h1>
            Meet <span className="text-gradient">{STUDIO_INFO.founder}</span>
          </h1>
          <p>
            MCA graduate, Full-Stack MERN Developer, and 3D Creative Lead behind{' '}
            <strong>{STUDIO_INFO.brand}</strong> in Najafgarh, New Delhi — crafting interactive 3D websites, digital photo albums, SEO systems, and scalable web apps.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2">
          <article className="glass-card">
            <div>
              <span className="eyebrow eyebrow--gold">Fresher Starting · Real Shipped Work</span>
              <h2 style={{ fontSize: 'clamp(1.55rem, 2.8vw, 2.1rem)', margin: '0.9rem 0 0.75rem' }}>
                Design · Develop · 3D Motion · Grow
              </h2>
              <p style={{ marginBottom: '0.9rem' }}>
                Starting my engineering journey with hands-on shipping across{' '}
                <strong>MongoDB, Express.js, React.js, Node.js, Next.js &amp; interactive 3D Web UI</strong>, I combine clean software engineering with practical digital marketing and visual storytelling so clients get products that stand out.
              </p>
              <p>
                Through <strong>{STUDIO_INFO.brand}</strong>, I work on a focused{' '}
                <strong>1–2 hours/day per client sprint model</strong> — giving startups and businesses direct founder-led delivery without agency overhead.
              </p>

              <div className="skill-chips">
                <span className="skill-chip">3D Web Animation</span>
                <span className="skill-chip">MERN Stack</span>
                <span className="skill-chip">GitHub &amp; Vercel</span>
                <span className="skill-chip">3D Photo Albums</span>
                <span className="skill-chip">Technical SEO</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.7rem' }}>
              <a className="btn btn--linkedin btn--sm" href={STUDIO_INFO.linkedinUrl} target="_blank" rel="noopener noreferrer">
                <Linkedin size={15} /> LinkedIn Profile
              </a>
              <a className="btn btn--outline btn--sm" href={STUDIO_INFO.githubUrl} target="_blank" rel="noopener noreferrer">
                <Github size={15} /> GitHub Repos
              </a>
            </div>
          </article>

          <aside className="studio-monolith">
            <div className="monolith-top">
              <span className="monolith-avatar">
                <img src="/assets/img/logo-mb.jpg" alt="Mayank Bhandari" />
              </span>
              <div>
                <strong style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: '1.15rem' }}>
                  {STUDIO_INFO.founder}
                </strong>
                <span style={{ fontSize: '0.84rem', color: 'var(--cyan-300)' }}>
                  Software Engineer &amp; 3D Creative Lead
                </span>
              </div>
            </div>

            <ul className="monolith-list">
              <li><span>Postgraduate</span><strong>MCA · Jain University</strong></li>
              <li><span>Undergraduate</span><strong>BCA · IITM, GGSIPU</strong></li>
              <li><span>Location</span><strong>{STUDIO_INFO.location}</strong></li>
              <li><span>Call / Hiring</span><strong>{STUDIO_INFO.phoneCall}</strong></li>
              <li><span>WhatsApp Desk</span><strong>{STUDIO_INFO.waClientDisplay}</strong></li>
            </ul>

            <a
              className="btn btn--whatsapp btn--sm"
              href={buildWhatsAppLink(
                STUDIO_INFO.waClientNumber,
                'Hi Mayank! I saw your About page and would like to connect.'
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              Message Mayank on WhatsApp →
            </a>
          </aside>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container">
          <SectionHeader
            eyebrow="Technical &amp; Creative Skills"
            center
            title="Full-Stack &amp; 3D Engineering Matrix"
            subtitle="Tools and technologies I use daily to build, animate, deploy, and rank client products."
          />

          <div className="grid-3">
            {TECH_STACK_GROUPS.map((group) => (
              <div className="glass-card" key={group.title}>
                <div>
                  <h3>{group.title}</h3>
                  <div className="skill-chips">
                    {group.items.map((item) => (
                      <span className="skill-chip" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Experience &amp; Education"
            gold
            title="Hands-On Industry &amp; Leadership Journey"
            subtitle="Real internships, SEO growth work, team leadership, and live client builds."
          />

          <div className="grid-2">
            {EXPERIENCE_TIMELINE.map((exp) => (
              <article className="glass-card" key={exp.company}>
                <div>
                  <div className="card-top">
                    <span className="card-tag">{exp.period}</span>
                    <Briefcase size={18} color="var(--gold-300)" aria-hidden="true" />
                  </div>
                  <h3>{exp.role} — {exp.company}</h3>
                  <p>{exp.details}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="grid-2" style={{ marginTop: '1.4rem' }}>
            <div className="glass-card">
              <div>
                <div className="card-top">
                  <span className="card-tag">Education</span>
                  <GraduationCap size={18} color="var(--cyan-300)" aria-hidden="true" />
                </div>
                <h3>Academic Foundation</h3>
                <p>
                  <strong>MCA (Master of Computer Applications)</strong> — Jain University (2022–2024)<br />
                  <strong>BCA (Bachelor of Computer Applications)</strong> — IITM, Janakpuri, GGSIPU (2018–2021)
                </p>
              </div>
            </div>

            <div className="glass-card">
              <div>
                <div className="card-top">
                  <span className="card-tag">Certifications &amp; Honors</span>
                  <Award size={18} color="var(--gold-300)" aria-hidden="true" />
                </div>
                <h3>Achievements &amp; Credentials</h3>
                <p>
                  Digital Marketing Foundations &amp; Leadership Tips (LinkedIn Learning) · Math Olympiad Nationwide Rank 153 · Recognized by Intern Ware Internship Cell.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
