import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ColorPalette, DARK_PALETTE, LIGHT_PALETTE, ThemeMode } from './tokens';

interface ThemeContextValue {
  mode: ThemeMode;
  colors: ColorPalette;
  fontScale: number;
  isDark: boolean;
  toggleTheme: () => void;
  setThemeMode: (mode: ThemeMode) => void;
  setFontScale: (scale: number) => void;
  cycleFontScale: () => void;
}

const STORAGE_THEME_KEY = '@carta_aberta:theme';
const STORAGE_SCALE_KEY = '@carta_aberta:font_scale';

const ThemeContext = createContext<ThemeContextValue | null>(null);

function detectInitialTheme(): ThemeMode {
  const hour = new Date().getHours();
  // Modo Quarta Vigília automático entre 22h e 05h
  return hour >= 22 || hour < 5 ? 'dark' : 'light';
}

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setMode] = useState<ThemeMode>(detectInitialTheme);
  const [fontScale, setFontScaleState] = useState<number>(1);

  useEffect(() => {
    (async () => {
      try {
        const savedTheme = await AsyncStorage.getItem(STORAGE_THEME_KEY);
        if (savedTheme === 'light' || savedTheme === 'dark') setMode(savedTheme);
        const savedScale = await AsyncStorage.getItem(STORAGE_SCALE_KEY);
        if (savedScale) {
          const parsed = Number(savedScale);
          if (!Number.isNaN(parsed) && parsed >= 0.85 && parsed <= 1.3) {
            setFontScaleState(parsed);
          }
        }
      } catch {
        // Fallback silencioso para tema padrão
      }
    })();
  }, []);

  const setThemeMode = (next: ThemeMode) => {
    setMode(next);
    AsyncStorage.setItem(STORAGE_THEME_KEY, next).catch(() => {});
  };

  const toggleTheme = () => {
    setThemeMode(mode === 'light' ? 'dark' : 'light');
  };

  const setFontScale = (scale: number) => {
    setFontScaleState(scale);
    AsyncStorage.setItem(STORAGE_SCALE_KEY, String(scale)).catch(() => {});
  };

  const cycleFontScale = () => {
    const steps = [0.92, 1, 1.16];
    const currentIdx = steps.findIndex(s => Math.abs(s - fontScale) < 0.04);
    const next = steps[(currentIdx + 1) % steps.length];
    setFontScale(next);
  };

  const value = useMemo<ThemeContextValue>(
    () => ({
      mode,
      colors: mode === 'dark' ? DARK_PALETTE : LIGHT_PALETTE,
      fontScale,
      isDark: mode === 'dark',
      toggleTheme,
      setThemeMode,
      setFontScale,
      cycleFontScale,
    }),
    [mode, fontScale]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme precisa estar dentro de ThemeProvider');
  return ctx;
}
