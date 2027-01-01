import { ExternalLink, Lock, Unlock } from 'lucide-react';

export default function ProjectCard({ project, onPreview, onRequestCode, isCodeUnlocked }) {
  return (
    <article className="glass-card">
      <div>
        <button
          className="project-thumb"
          type="button"
          onClick={() =>
            onPreview({
              image: project.image,
              title: project.title,
              desc: project.summary
            })
          }
        >
          <img src={project.image} alt={project.title} loading="lazy" />
          <span className="work-zoom-pill">Inspect Preview</span>
        </button>

        <div className="card-top" style={{ marginBottom: '0.55rem' }}>
          <span className="card-tag">{project.badge}</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--gold-300)' }}>
            {project.highlight}
          </span>
        </div>

        <h3>{project.title}</h3>
        <p>{project.summary}</p>

        <div className="skill-chips">
          {project.stack.map((tech) => (
            <span className="skill-chip" key={tech}>
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
        <button
          className="btn btn--outline btn--sm"
          type="button"
          onClick={() => onRequestCode(project)}
        >
          {isCodeUnlocked ? <Unlock size={15} color="var(--green-400)" /> : <Lock size={15} color="var(--gold-300)" />}
          {isCodeUnlocked ? 'Open Repo' : 'View Code (Locked)'}
        </button>

        <button
          className="btn btn--cyan btn--sm"
          type="button"
          onClick={() =>
            onPreview({
              image: project.image,
              title: project.title,
              desc: project.summary
            })
          }
        >
          <ExternalLink size={15} /> Preview UI
        </button>
      </div>
    </article>
  );
}
