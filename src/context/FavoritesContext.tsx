import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { useAuth } from './useAuth';
import { FavoritesContext } from './useFavorites';

const storageKey = (uid: string) => `learnlingo_favorites_${uid}`;
function readFavorites(uid: string): string[] {
  try {
    const values: unknown = JSON.parse(localStorage.getItem(storageKey(uid)) ?? '[]');
    return Array.isArray(values) ? [...new Set(values.filter((id): id is string => typeof id === 'string'))] : [];
  } catch { return []; }
}

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const uid = user?.uid ?? null;
  const [sessionFavorites, setSessionFavorites] = useState<Record<string, string[]>>({});
  const storedFavorites = useMemo(() => uid ? readFavorites(uid) : [], [uid]);
  const favoriteIds = uid ? sessionFavorites[uid] ?? storedFavorites : [];

  useEffect(() => {
    if (!uid || !sessionFavorites[uid]) return;
    try { localStorage.setItem(storageKey(uid), JSON.stringify(sessionFavorites[uid])); }
    catch { /* Favorites remain usable for this session. */ }
  }, [uid, sessionFavorites]);

  const toggleFavorite = (id: string) => {
    if (!uid) return;
    setSessionFavorites((all) => {
      const ids = all[uid] ?? storedFavorites;
      return { ...all, [uid]: ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id] };
    });
  };

  return <FavoritesContext.Provider value={{ favoriteIds, toggleFavorite }}>
    {children}
  </FavoritesContext.Provider>;
}
