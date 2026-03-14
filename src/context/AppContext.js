import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { v4 as uuid } from 'uuid';
import { storage } from '../utils/storage';

const AppContext = createContext();

const DEFAULT_PROFILE = {
  name: '',
  tagline: 'Full Stack Developer',
  bio: '',
  avatar: '',
  setupDone: false,
};

export function AppProvider({ children }) {
  const [profile, setProfile] = useState(() => storage.getProfile() || DEFAULT_PROFILE);
  const [links, setLinks] = useState(() => storage.getLinks());
  const [toast, setToast] = useState(null);

  useEffect(() => { storage.saveProfile(profile); }, [profile]);
  useEffect(() => { storage.saveLinks(links); }, [links]);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: uuid() });
    setTimeout(() => setToast(null), 3000);
  }, []);

  const updateProfile = useCallback((data) => {
    setProfile((p) => ({ ...p, ...data }));
  }, []);

  const addLink = useCallback((linkData) => {
    const link = { ...linkData, id: uuid(), clicks: 0, createdAt: Date.now() };
    setLinks((prev) => [...prev, link]);
    return link;
  }, []);

  const updateLink = useCallback((id, data) => {
    setLinks((prev) => prev.map((l) => l.id === id ? { ...l, ...data } : l));
  }, []);

  const deleteLink = useCallback((id) => {
    setLinks((prev) => prev.filter((l) => l.id !== id));
  }, []);

  const trackClick = useCallback((id) => {
    setLinks((prev) => prev.map((l) => l.id === id ? { ...l, clicks: (l.clicks || 0) + 1 } : l));
  }, []);

  const reorderLinks = useCallback((fromIdx, toIdx) => {
    setLinks((prev) => {
      const arr = [...prev];
      const [moved] = arr.splice(fromIdx, 1);
      arr.splice(toIdx, 0, moved);
      return arr;
    });
  }, []);

  return (
    <AppContext.Provider value={{ profile, links, toast, updateProfile, addLink, updateLink, deleteLink, trackClick, reorderLinks, showToast }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
