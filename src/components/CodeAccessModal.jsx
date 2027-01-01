import { useEffect, useState } from 'react';
import { Lock, MessageCircle, Unlock, X } from 'lucide-react';
import { STUDIO_INFO, buildWhatsAppLink } from '../data/studioData';

export default function CodeAccessModal({ project, unlockedRepos, onUnlockSuccess, onClose }) {
  const [pin, setPin] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!project) return undefined;
    setPin('');
    setError('');
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  const repoUrl = unlockedRepos?.[project.id];

  const handleUnlock = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/projects/unlock', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin: pin.trim() })
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Invalid access code.');
        setLoading(false);
        return;
      }
      onUnlockSuccess(data.repos);
    } catch {
      setError('Unable to verify code right now. Please request access on WhatsApp.');
    } finally {
      setLoading(false);
    }
  };

  const waRequestUrl = buildWhatsAppLink(
    STUDIO_INFO.waClientNumber,
    `Hi Mayank! I would like to request View Code access for "${project.title}" from your portfolio.`
  );

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`Source Code Access — ${project.title}`}
      onClick={onClose}
    >
      <div className="modal-card" style={{ maxWidth: '520px', padding: '1.6rem' }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div className="icon-box icon-box--gold" aria-hidden="true">
              {repoUrl ? <Unlock size={20} /> : <Lock size={20} />}
            </div>
            <div>
              <span className="card-tag">Protected Source Code</span>
              <h3 style={{ fontSize: '1.15rem', marginTop: '0.35rem' }}>{project.title}</h3>
            </div>
          </div>

          <button className="btn btn--outline btn--sm" type="button" onClick={onClose} aria-label="Close modal">
            <X size={16} />
          </button>
        </div>

        {repoUrl ? (
          <div style={{ marginTop: '1.25rem', display: 'grid', gap: '0.9rem' }}>
            <div className="form-feedback form-feedback--success" style={{ marginTop: 0 }}>
              Access granted! Repository link is unlocked for this session.
            </div>
            <a
              className="btn btn--gold"
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open GitHub Repository →
            </a>
          </div>
        ) : (
          <div style={{ marginTop: '1.15rem', display: 'grid', gap: '1rem' }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              Source code links are locked to protect client work and architecture. Enter your client/recruiter access code or request instant permission on WhatsApp.
            </p>

            <form onSubmit={handleUnlock} style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
              <input
                className="form-control"
                style={{ flex: '1 1 200px' }}
                type="password"
                placeholder="Enter Access Code..."
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                required
              />
              <button className="btn btn--gold" type="submit" disabled={loading}>
                {loading ? 'Checking...' : 'Unlock Code'}
              </button>
            </form>

            {error && (
              <p style={{ color: 'var(--red-400)', fontSize: '0.84rem' }}>{error}</p>
            )}

            <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '0.9rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-soft)' }}>Need a code?</span>
              <a
                className="btn btn--whatsapp btn--sm"
                href={waRequestUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={15} /> Request Access on WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
