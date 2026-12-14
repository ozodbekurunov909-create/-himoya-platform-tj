import {useEffect, useState} from 'react';
import type {AppPreferences, FontScale, LanguageCode, ThemeMode} from '../types/domain';

const PREFERENCES_STORAGE_KEY = 'himoya_ui_preferences_v1';

const DEFAULT_PREFERENCES: AppPreferences = {
  theme: 'light',
  fontScale: 'standard',
  language: 'tg',
};

function readStoredPreferences(): AppPreferences {
  if (typeof window === 'undefined') {
    return DEFAULT_PREFERENCES;
  }

  try {
    const raw = window.localStorage.getItem(PREFERENCES_STORAGE_KEY);
    if (!raw) {
      return DEFAULT_PREFERENCES;
    }
    const parsed = JSON.parse(raw) as Partial<AppPreferences>;
    return {
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
      fontScale: parsed.fontScale === 'large' ? 'large' : 'standard',
      language:
        parsed.language === 'ru' ||
        parsed.language === 'uz' ||
        parsed.language === 'en'
          ? parsed.language
          : 'tg',
    };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

export function useSettings() {
  const [preferences, setPreferences] = useState<AppPreferences>(() =>
    readStoredPreferences()
  );

  useEffect(() => {
    const root = document.documentElement;
    if (preferences.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    root.style.fontSize = preferences.fontScale === 'large' ? '18px' : '16px';
    root.lang = preferences.language;

    try {
      window.localStorage.setItem(
        PREFERENCES_STORAGE_KEY,
        JSON.stringify(preferences)
      );
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [preferences]);

  const setTheme = (theme: ThemeMode) =>
    setPreferences((prev) => ({...prev, theme}));

  const toggleTheme = () =>
    setPreferences((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));

  const setFontScale = (fontScale: FontScale) =>
    setPreferences((prev) => ({...prev, fontScale}));

  const setLanguage = (language: LanguageCode) =>
    setPreferences((prev) => ({...prev, language}));

  const resetPreferences = () => setPreferences(DEFAULT_PREFERENCES);

  return {
    preferences,
    setTheme,
    toggleTheme,
    setFontScale,
    setLanguage,
    resetPreferences,
  };
}
