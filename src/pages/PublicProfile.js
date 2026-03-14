import { useApp } from '../context/AppContext';
import { PLATFORMS } from '../utils/platforms';
import '../styles/PublicProfile.css';

export default function PublicProfile() {
  const { profile, links, trackClick, showToast } = useApp();

  const publicLinks = links.filter((l) => l.isPublic !== false);

  const initials = profile.name
    ? profile.name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()
    : '?';

  const handleClick = (link) => {
    trackClick(link.id);
    window.open(link.url, '_blank', 'noreferrer');
  };

  const copyProfile = () => {
    navigator.clipboard.writeText(window.location.href);
    showToast('Link copied!');
  };

  return (
    <div className="pub">
      <div className="pub__bg">
        <div className="pub__orb pub__orb--1" />
        <div className="pub__orb pub__orb--2" />
      </div>

      <div className="pub__card">
        <div className="pub__avatar">{initials}</div>
        <h1 className="pub__name">{profile.name || 'Developer'}</h1>
        <p className="pub__tagline">{profile.tagline}</p>
        {profile.bio && <p className="pub__bio">{profile.bio}</p>}

        <div className="pub__links">
          {publicLinks.length === 0 ? (
            <p className="pub__empty">No links added yet.</p>
          ) : (
            publicLinks.map((link) => {
              const p = PLATFORMS[link.platform] || PLATFORMS.other;
              return (
                <button
                  key={link.id}
                  className="pub__link"
                  style={{ '--pl-color': p.color, '--pl-glow': p.glow, '--pl-bg': p.bg }}
                  onClick={() => handleClick(link)}
                >
                  <span className="pub__link-icon" dangerouslySetInnerHTML={{ __html: p.icon }} />
                  <span className="pub__link-body">
                    <span className="pub__link-title">{link.title}</span>
                    {link.description && <span className="pub__link-desc">{link.description}</span>}
                  </span>
                  <span className="pub__link-arrow">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="pub__footer">
          <button className="pub__share" onClick={copyProfile}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
            Share profile
          </button>
          <span className="pub__brand">
            Powered by <a href="/" style={{ color: 'var(--accent)' }}>DevLinks</a>
          </span>
        </div>
      </div>
    </div>
  );
}
