import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import * as auth from '../services/auth';
import { KEYS, getItem, setItem } from '../storage/storage';
import { lightTheme, darkTheme } from '../theme/theme';

export const DEFAULT_SETTINGS = {
  darkMode: false,
  language: 'Русский',
  currency: '₽',
  showPrices: true,
  compactList: false,
  grade: '9 класс',
};

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);

  // Загружаем сессию и настройки из локального хранилища при запуске
  useEffect(() => {
    (async () => {
      const [session, storedSettings] = await Promise.all([
        auth.getSession(),
        getItem(KEYS.SETTINGS, {}),
      ]);
      setSettings({ ...DEFAULT_SETTINGS, ...storedSettings });
      if (session) {
        setUser(session);
        setFavorites(await getItem(KEYS.favorites(session.email), []));
      }
      setReady(true);
    })();
  }, []);

  const signIn = useCallback(async (session) => {
    setUser(session);
    setFavorites(await getItem(KEYS.favorites(session.email), []));
  }, []);

  const signOut = useCallback(async () => {
    await auth.logout();
    setUser(null);
    setFavorites([]);
  }, []);

  const toggleFavorite = useCallback(
    async (product) => {
      if (!user) return;
      const exists = favorites.some((f) => f.id === product.id);
      const next = exists
        ? favorites.filter((f) => f.id !== product.id)
        : [...favorites, { ...product, addedAt: new Date().toISOString() }];
      setFavorites(next);
      await setItem(KEYS.favorites(user.email), next);
    },
    [favorites, user]
  );

  const updateSettings = useCallback(
    async (patch) => {
      const next = { ...settings, ...patch };
      setSettings(next);
      await setItem(KEYS.SETTINGS, next);
    },
    [settings]
  );

  const value = useMemo(
    () => ({
      ready,
      user,
      favorites,
      settings,
      theme: settings.darkMode ? darkTheme : lightTheme,
      isFavorite: (id) => favorites.some((f) => f.id === id),
      signIn,
      signOut,
      toggleFavorite,
      updateSettings,
    }),
    [ready, user, favorites, settings, signIn, signOut, toggleFavorite, updateSettings]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext);
