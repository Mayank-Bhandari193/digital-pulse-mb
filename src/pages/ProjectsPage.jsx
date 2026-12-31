import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CREATIVE_SAMPLES, ENGINEERING_PROJECTS } from '../data/studioData';
import SectionHeader from '../components/SectionHeader';
import ProjectCard from '../components/ProjectCard';
import LightboxModal from '../components/LightboxModal';

export default function ProjectsPage() {
  const [devFilter, setDevFilter] = useState('all');
  const [designFilter, setDesignFilter] = useState('all');
  const [previewItem, setPreviewItem] = useState(null);

  const visibleProjects =
    devFilter === 'all'
      ? ENGINEERING_PROJECTS
      : ENGINEERING_PROJECTS.filter((p) => p.category === devFilter);

  const visibleSamples =
    designFilter === 'all'
      ? CREATIVE_SAMPLES
      : CREATIVE_SAMPLES.filter((s) => s.category === designFilter);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>Projects &amp; Portfolio</span>
          </div>
          <span className="eyebrow">Shipped Work · GitHub &amp; Vercel</span>
          <h1>
            Engineering &amp; <span className="text-gradient">Creative Portfolio</span>
          </h1>
          <p>
            A curated look at Mayank Bhandari’s MERN Stack, Next.js &amp; AI full-stack builds alongside real client posters, social creatives, and brand systems.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="filter-bar">
            <SectionHeader
              eyebrow="Full-Stack &amp; MERN"
              gold
              title="Software Engineering Projects"
              subtitle="Clean modular codebases hosted on GitHub and architected for Vercel."
            />
            <div className="filter-pills" role="group" aria-label="Filter software projects">
              {[
                { key: 'all', label: 'All Builds' },
                { key: 'mern', label: 'MERN Stack' },
                { key: 'fullstack', label: 'Next.js & AI' }
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  className={`filter-pill ${devFilter === tab.key ? 'is-active' : ''}`}
                  onClick={() => setDevFilter(tab.key)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid-2">
            {visibleProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onPreview={setPreviewItem}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container">
          <div className="filter-bar">
            <SectionHeader
              eyebrow="Visual &amp; Brand Design"
              title="Client Creatives &amp; Studio Flyers"
              subtitle="Click any creative below to inspect it at full resolution."
            />
            <div className="filter-pills" role="group" aria-label="Filter creative samples">
              {[
                { key: 'all', label: 'All Creatives' },
                { key: 'branding', label: 'Studio Posters' },
                { key: 'posts', label: 'Social Posts' },
                { key: 'catalog', label: 'Product / Tech' }
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  className={`filter-pill ${designFilter === tab.key ? 'is-active' : ''}`}
                  onClick={() => setDesignFilter(tab.key)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid-3">
            {visibleSamples.map((sample) => (
              <article className="glass-card" key={sample.id}>
                <div>
                  <button
                    className="project-thumb"
                    type="button"
                    onClick={() => setPreviewItem(sample)}
                  >
                    <img src={sample.image} alt={sample.title} loading="lazy" />
                    <span className="work-zoom-pill">Zoom</span>
                  </button>
                  <h3>{sample.title}</h3>
                  <p>{sample.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <LightboxModal item={previewItem} onClose={() => setPreviewItem(null)} />
    </>
  );
}
