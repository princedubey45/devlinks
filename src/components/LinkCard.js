import { useState } from 'react';
import { PLATFORMS } from '../utils/platforms';
import '../styles/LinkCard.css';

export default function LinkCard({ link, onEdit, onDelete, onVisit }) {
  const [confirming, setConfirming] = useState(false);
  const p = PLATFORMS[link.platform] || PLATFORMS.other;

  const handleDelete = () => {
    if (confirming) { onDelete(link.id); }
    else { setConfirming(true); setTimeout(() => setConfirming(false), 2500); }
  };

  return (
    <div className="link-card" style={{ '--accent': p.color, '--glow': p.glow, '--bg': p.bg }}>
      <div className="link-card__bar" />
      <div className="link-card__inner">
        <div className="link-card__icon" dangerouslySetInnerHTML={{ __html: p.icon }} />
        <div className="link-card__info">
          <span className="link-card__platform">{p.label}</span>
          <span className="link-card__title">{link.title}</span>
          <a className="link-card__url" href={link.url} target="_blank" rel="noreferrer" onClick={() => onVisit(link.id)}>
            {link.url.replace(/^https?:\/\//, '')}
          </a>
          {link.description && <span className="link-card__desc">{link.description}</span>}
        </div>
        <div className="link-card__meta">
          <span className="link-card__clicks">{link.clicks || 0} clicks</span>
          {!link.isPublic && <span className="link-card__private">Private</span>}
        </div>
        <div className="link-card__actions">
          <button className="lc-btn lc-btn--visit" onClick={() => { onVisit(link.id); window.open(link.url, '_blank'); }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          </button>
          <button className="lc-btn lc-btn--edit" onClick={() => onEdit(link)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
          </button>
          <button className={`lc-btn lc-btn--delete ${confirming ? 'confirming' : ''}`} onClick={handleDelete} title={confirming ? 'Click again to confirm' : 'Delete'}>
            {confirming
              ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>
              : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
            }
          </button>
        </div>
      </div>
    </div>
  );
}
