import { useState, useEffect } from 'react';
import { PLATFORMS } from '../utils/platforms';
import '../styles/Modal.css';

const EMPTY = { title: '', url: '', platform: 'github', description: '', isPublic: true };

export default function LinkModal({ link, onSave, onClose }) {
  const [form, setForm] = useState(EMPTY);

  useEffect(() => {
    setForm(link ? { title: link.title, url: link.url, platform: link.platform, description: link.description || '', isPublic: link.isPublic !== false } : EMPTY);
  }, [link]);

  const p = PLATFORMS[form.platform] || PLATFORMS.other;

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handlePlatform = (e) => {
    const pl = e.target.value;
    setForm((f) => ({ ...f, platform: pl, url: f.url || PLATFORMS[pl]?.placeholder || '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.url.trim()) return;
    onSave(form);
  };

  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ '--m-accent': p.color }}>
        <div className="modal__header">
          <h2>{link ? 'Edit Link' : 'Add New Link'}</h2>
          <button className="modal__close" onClick={onClose}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal__form">
          <div className="mf-group">
            <label>Platform</label>
            <div className="mf-platform-grid">
              {Object.entries(PLATFORMS).map(([key, val]) => (
                <button
                  type="button"
                  key={key}
                  className={`mf-platform-btn ${form.platform === key ? 'active' : ''}`}
                  style={{ '--p-color': val.color, '--p-bg': val.bg }}
                  onClick={() => handlePlatform({ target: { value: key } })}
                >
                  <span dangerouslySetInnerHTML={{ __html: val.icon }} />
                  <span>{val.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mf-group">
            <label htmlFor="title">Display Title *</label>
            <input id="title" value={form.title} onChange={(e) => set('title', e.target.value)} placeholder={`My ${p.label}`} required />
          </div>

          <div className="mf-group">
            <label htmlFor="url">URL *</label>
            <input id="url" type="url" value={form.url} onChange={(e) => set('url', e.target.value)} placeholder={p.placeholder} required />
          </div>

          <div className="mf-group">
            <label htmlFor="desc">Short Description</label>
            <input id="desc" value={form.description} onChange={(e) => set('description', e.target.value)} placeholder="Optional tagline for this link..." />
          </div>

          <label className="mf-toggle">
            <input type="checkbox" checked={form.isPublic} onChange={(e) => set('isPublic', e.target.checked)} />
            <span className="mf-toggle__track"><span className="mf-toggle__thumb" /></span>
            <span>Show on public profile</span>
          </label>

          <div className="modal__footer">
            <button type="button" className="mf-btn mf-btn--ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="mf-btn mf-btn--primary">{link ? 'Save Changes' : 'Add Link'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
