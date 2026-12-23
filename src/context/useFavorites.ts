import { createContext, useContext } from 'react';

interface FavoritesContextValue {
  favoriteIds: string[];
  toggleFavorite: (id: string) => void;
}

export const FavoritesContext = createContext<FavoritesContextValue | undefined>(undefined);
export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error('useFavorites must be used within FavoritesProvider');
  return context;
}
