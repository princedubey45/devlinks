const KEYS = {
  PROFILE: 'devlinks_profile',
  LINKS: 'devlinks_links',
};

export const storage = {
  getProfile: () => {
    try {
      const d = localStorage.getItem(KEYS.PROFILE);
      return d ? JSON.parse(d) : null;
    } catch { return null; }
  },
  saveProfile: (profile) => {
    localStorage.setItem(KEYS.PROFILE, JSON.stringify(profile));
  },
  getLinks: () => {
    try {
      const d = localStorage.getItem(KEYS.LINKS);
      return d ? JSON.parse(d) : [];
    } catch { return []; }
  },
  saveLinks: (links) => {
    localStorage.setItem(KEYS.LINKS, JSON.stringify(links));
  },
};
