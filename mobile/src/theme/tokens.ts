// ============================================================================
// CARTA ABERTA — DESIGN SYSTEM EDITORIAL BÍBLICO (Limpo, Sereno e Minimalista)
// Baseado na identidade real do canal:
// - Dia: Pergaminho Algodão, Café/Ébano e Ouro Antigo (Podcast #22 & Temp. 3)
// - Noite: Estúdio Obsidiana e Ouro Suave (Banner YouTube & Quarta Vigília 03h)
// ============================================================================

export type ThemeMode = 'light' | 'dark';
export type TrackKey = 'eles' | 'elas' | 'casal' | 'vigilia';

export interface ColorPalette {
  bgCanvas: string;
  bgSurface: string;
  bgWarm: string;
  borderSubtle: string;
  borderStrong: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  brandPrimary: string;
  brandPrimarySoft: string;
  brandGold: string;
  brandGoldSoft: string;
  onBrandPrimary: string;
  bibleHighlight: string;
  tracks: Record<TrackKey, { fg: string; bg: string }>;
  liveRed: string;
  liveRedBg: string;
}

export const LIGHT_PALETTE: ColorPalette = {
  bgCanvas: '#FBF8F3',          // Pergaminho Algodão (fundo principal sereno)
  bgSurface: '#FFFFFF',         // Folha limpa
  bgWarm: '#F4EFE6',            // Linho suave (blocos sutis sem peso)
  borderSubtle: '#EAE2D6',      // Hairline 1px editorial
  borderStrong: '#D9CEC0',
  textPrimary: '#1E1814',       // Tinta Café/Ébano
  textSecondary: '#665A50',     // Sépia calmo
  textMuted: '#94887D',         // Cinza pergaminho
  brandPrimary: '#966D36',      // Ouro Antigo (único acento nobre)
  brandPrimarySoft: 'rgba(150, 109, 54, 0.09)',
  brandGold: '#B89153',
  brandGoldSoft: 'rgba(184, 145, 83, 0.14)',
  onBrandPrimary: '#FDFBF7',
  bibleHighlight: 'rgba(232, 200, 114, 0.32)',
  // Tons das trilhas ainda mais contidos e harmônicos (zero poluição visual)
  tracks: {
    eles: { fg: '#394D59', bg: '#EEF2F4' },
    elas: { fg: '#8B5A55', bg: '#F6EFEE' },
    casal: { fg: '#8D6735', bg: '#F5EFE5' },
    vigilia: { fg: '#4F5E48', bg: '#EFF2EC' },
  },
  liveRed: '#B53D32',
  liveRedBg: '#FAEEED',
};

export const DARK_PALETTE: ColorPalette = {
  bgCanvas: '#101215',          // Preto Estúdio (Banner @cartabertacast)
  bgSurface: '#161A1F',         // Cartão discreto
  bgWarm: '#1D2229',            // Superfície de apoio
  borderSubtle: '#262C34',      // Hairline noturna
  borderStrong: '#343C47',
  textPrimary: '#F3EEE6',       // Pergaminho suave
  textSecondary: '#A29A90',
  textMuted: '#726C65',
  brandPrimary: '#CFA562',      // Ouro Quarta Vigília
  brandPrimarySoft: 'rgba(207, 165, 98, 0.12)',
  brandGold: '#DFB97B',
  brandGoldSoft: 'rgba(223, 185, 123, 0.14)',
  onBrandPrimary: '#12100D',
  bibleHighlight: 'rgba(207, 165, 98, 0.22)',
  tracks: {
    eles: { fg: '#8CB0C4', bg: 'rgba(140, 176, 196, 0.12)' },
    elas: { fg: '#CFA09B', bg: 'rgba(207, 160, 155, 0.12)' },
    casal: { fg: '#D8B376', bg: 'rgba(216, 179, 118, 0.12)' },
    vigilia: { fg: '#9DB391', bg: 'rgba(157, 179, 145, 0.12)' },
  },
  liveRed: '#E06C62',
  liveRedBg: 'rgba(224, 108, 98, 0.14)',
};

export const FONTS = {
  display: 'CormorantGaramond_700Bold',
  displaySemi: 'CormorantGaramond_600SemiBold',
  displayItalic: 'CormorantGaramond_600SemiBold_Italic',
  uiRegular: 'PlusJakartaSans_400Regular',
  uiMedium: 'PlusJakartaSans_500Medium',
  uiSemi: 'PlusJakartaSans_600SemiBold',
  uiBold: 'PlusJakartaSans_700Bold',
  script: 'Caveat_600SemiBold',
};

export const RADII = {
  xl: 18,
  lg: 14,
  md: 10,
  pill: 999,
};

export const SPACING = {
  xs: 6,
  sm: 12,
  md: 18,
  lg: 24,
  xl: 32,
};
