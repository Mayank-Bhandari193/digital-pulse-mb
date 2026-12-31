import { useEffect } from 'react';
import { X } from 'lucide-react';

export default function LightboxModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-img-wrap">
          <img src={item.image} alt={item.title} />
        </div>
        <div className="modal-body">
          <div>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.2rem' }}>{item.title}</h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>{item.desc}</p>
          </div>
          <button className="btn btn--outline btn--sm" type="button" onClick={onClose}>
            <X size={16} /> Close
          </button>
        </div>
      </div>
    </div>
  );
}
