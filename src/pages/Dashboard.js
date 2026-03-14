import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import LinkCard from '../components/LinkCard';
import LinkModal from '../components/LinkModal';
import ProfileModal from '../components/ProfileModal';
import '../styles/Dashboard.css';

export default function Dashboard() {
  const { profile, links, addLink, updateLink, deleteLink, trackClick, showToast } = useApp();
  const [linkModal, setLinkModal] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [profileModal, setProfileModal] = useState(!profile.setupDone);

  const totalClicks = links.reduce((s, l) => s + (l.clicks || 0), 0);
  const publicLinks = links.filter((l) => l.isPublic !== false);

  const handleSave = (form) => {
    if (editTarget) {
      updateLink(editTarget.id, form);
      showToast('Link updated ✓');
    } else {
      addLink(form);
      showToast('Link added ✓');
    }
    setLinkModal(false);
    setEditTarget(null);
  };

  const handleEdit = (link) => { setEditTarget(link); setLinkModal(true); };
  const handleDelete = (id) => { deleteLink(id); showToast('Link removed', 'info'); };

  const shareUrl = `${window.location.origin}/profile`;
  const copyShare = () => { navigator.clipboard.writeText(shareUrl); showToast('Profile link copied!'); };

  const initials = profile.name
    ? profile.name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()
    : '??';

  return (
    <div className="dash">
      {/* Ambient bg */}
      <div className="dash__bg">
        <div className="dash__orb dash__orb--1" />
        <div className="dash__orb dash__orb--2" />
      </div>

      {/* Header */}
      <header className="dash__header">
        <div className="dash__logo">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
          DevLinks
        </div>
        <nav className="dash__nav">
          <Link to="/profile" target="_blank" className="dash__nav-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            Preview
          </Link>
          <button className="dash__nav-link" onClick={copyShare}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
            Share
          </button>
        </nav>
      </header>

      <main className="dash__main">
        {/* Profile hero */}
        <section className="profile-hero">
          <div className="profile-hero__avatar" onClick={() => setProfileModal(true)}>
            {initials}
            <span className="profile-hero__avatar-edit">✏</span>
          </div>
          <div className="profile-hero__info">
            <h1 className="profile-hero__name">{profile.name || 'Your Name'}</h1>
            <p className="profile-hero__tagline">{profile.tagline}</p>
            {profile.bio && <p className="profile-hero__bio">{profile.bio}</p>}
          </div>
          <button className="profile-hero__edit-btn" onClick={() => setProfileModal(true)}>
            Edit Profile
          </button>
        </section>

        {/* Stats */}
        <section className="stats-row">
          {[
            { label: 'Total Links', value: links.length, color: '#7c3aed' },
            { label: 'Public', value: publicLinks.length, color: '#10b981' },
            { label: 'Total Clicks', value: totalClicks, color: '#06b6d4' },
            { label: 'Private', value: links.length - publicLinks.length, color: '#f59e0b' },
          ].map((s) => (
            <div className="stat" key={s.label} style={{ '--s-color': s.color }}>
              <span className="stat__value">{s.value}</span>
              <span className="stat__label">{s.label}</span>
            </div>
          ))}
        </section>

        {/* Links section */}
        <section className="links-section">
          <div className="links-section__header">
            <h2>Your Links</h2>
            <button className="add-btn" onClick={() => { setEditTarget(null); setLinkModal(true); }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
              Add Link
            </button>
          </div>

          {links.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state__icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
              </div>
              <h3>No links yet</h3>
              <p>Add your GitHub, LeetCode, CodeChef profiles and more</p>
              <button className="add-btn" onClick={() => setLinkModal(true)}>Add your first link</button>
            </div>
          ) : (
            <div className="links-grid">
              {links.map((link) => (
                <LinkCard
                  key={link.id}
                  link={link}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onVisit={trackClick}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {linkModal && (
        <LinkModal
          link={editTarget}
          onSave={handleSave}
          onClose={() => { setLinkModal(false); setEditTarget(null); }}
        />
      )}
      {profileModal && <ProfileModal onClose={() => setProfileModal(false)} />}
    </div>
  );
}
