import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CREATIVE_SAMPLES, ENGINEERING_PROJECTS } from '../data/studioData';
import SectionHeader from '../components/SectionHeader';
import ProjectCard from '../components/ProjectCard';
import PhotoAlbum3D from '../components/PhotoAlbum3D';
import LightboxModal from '../components/LightboxModal';
import CodeAccessModal from '../components/CodeAccessModal';

export default function ProjectsPage() {
  const [devFilter, setDevFilter] = useState('all');
  const [designFilter, setDesignFilter] = useState('all');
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
            <Link to="/">Home</Link> <span>/</span> <span>Projects &amp; 3D Album</span>
          </div>
          <span className="eyebrow">Shipped Work · Protected Repositories</span>
          <h1>
            3D Experiences, <span className="text-gradient">MERN &amp; Creative Portfolio</span>
          </h1>
          <p>
            Explore Mayank Bhandari’s interactive 5/10/15-page 3D Photo Album demo, full-stack MERN/Next.js applications (with passcode-locked View Code), and clean client brand visuals.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Interactive Demo"
            gold
            center
            title="3D Digital Photo Album Showcase (5 / 10 / 15 Pages)"
            subtitle="Experience our ₹2,499–₹6,999 interactive 3D flipbook album — customizable for weddings, events, and brand lookbooks."
          />
          <PhotoAlbum3D onInspect={setPreviewItem} />
        </div>
      </section>

      <section className="section section--surface">
        <div className="container">
          <div className="filter-bar">
            <SectionHeader
              eyebrow="Full-Stack &amp; MERN · Code Locked"
              gold
              title="Software Engineering Projects"
              subtitle="Inspect UI previews freely; click View Code (Locked) to unlock with passcode or request access."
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
                onRequestCode={handleRequestCode}
                isCodeUnlocked={Boolean(unlockedRepos?.[project.id])}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="filter-bar">
            <SectionHeader
              eyebrow="Visual &amp; Brand Design"
              title="Client Creatives &amp; Brand Showcase"
              subtitle="Clean client campaign graphics — click any card to inspect full resolution."
            />
            <div className="filter-pills" role="group" aria-label="Filter creative samples">
              {[
                { key: 'all', label: 'All Creatives' },
                { key: 'branding', label: 'Brand & Web' },
                { key: 'posts', label: 'Social & Flyers' },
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
      <CodeAccessModal
        project={codeProject}
        unlockedRepos={unlockedRepos}
        onUnlockSuccess={(repos) => setUnlockedRepos(repos)}
        onClose={() => setCodeProject(null)}
      />
    </>
  );
}
