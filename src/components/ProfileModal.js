import { useState } from 'react';
import { useApp } from '../context/AppContext';
import '../styles/Modal.css';

export default function ProfileModal({ onClose }) {
  const { profile, updateProfile, showToast } = useApp();
  const [form, setForm] = useState({ name: profile.name, tagline: profile.tagline, bio: profile.bio });

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile({ ...form, setupDone: true });
    showToast('Profile updated!');
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal__header">
          <h2>Edit Profile</h2>
          <button className="modal__close" onClick={onClose}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
        <form onSubmit={handleSubmit} className="modal__form">
          <div className="mf-group">
            <label htmlFor="pname">Your Name *</label>
            <input id="pname" value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="Alex Johnson" required />
          </div>
          <div className="mf-group">
            <label htmlFor="tagline">Tagline</label>
            <input id="tagline" value={form.tagline} onChange={(e) => set('tagline', e.target.value)} placeholder="Full Stack Developer" />
          </div>
          <div className="mf-group">
            <label htmlFor="bio">Bio</label>
            <textarea id="bio" value={form.bio} onChange={(e) => set('bio', e.target.value)} placeholder="Tell visitors a bit about yourself..." rows={3} />
          </div>
          <div className="modal__footer">
            <button type="button" className="mf-btn mf-btn--ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="mf-btn mf-btn--primary">Save Profile</button>
          </div>
        </form>
      </div>
    </div>
  );
}
