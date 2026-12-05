// ============================================================================
// CARTA ABERTA — DESIGN SYSTEM "LUZ DOS CÉUS" (Branco Celestial, Brilho e Paz)
// - Dia: Branco Puro, Nuvem Perolada, Brilho Celestial e Ouro Champanhe
// - Noite: Céu Estrelado da Quarta Vigília e Luz Dourada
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
  skyTint: string;
  onBrandPrimary: string;
  bibleHighlight: string;
  tracks: Record<TrackKey, { fg: string; bg: string }>;
  liveRed: string;
  liveRedBg: string;
}

export const LIGHT_PALETTE: ColorPalette = {
  bgCanvas: '#FAFBFD',          // Branco celestial quase etéreo
  bgSurface: '#FFFFFF',         // Branco puro luminoso
  bgWarm: '#F3F5F9',            // Pérola suave para pills e campos
  borderSubtle: '#EAEEF5',      // Linha de luz delicada
  borderStrong: '#DCE2EC',
  textPrimary: '#191D26',       // Grafite sereno de alta nitidez
  textSecondary: '#5F6675',     // Cinza celeste calmo
  textMuted: '#8F96A6',         // Cinza nuvem
  brandPrimary: '#A57B35',      // Ouro Champanhe Celestial
  brandPrimarySoft: 'rgba(165, 123, 53, 0.09)',
  brandGold: '#D8B268',
  brandGoldSoft: 'rgba(216, 178, 104, 0.16)',
  skyTint: 'rgba(196, 220, 255, 0.34)',
  onBrandPrimary: '#FFFFFF',
  bibleHighlight: 'rgba(248, 224, 134, 0.45)',
  tracks: {
    eles: { fg: '#33526A', bg: '#EDF3F8' },
    elas: { fg: '#925B58', bg: '#FAF0EF' },
    casal: { fg: '#9B7131', bg: '#FBF5E9' },
    vigilia: { fg: '#496350', bg: '#EEF5F0' },
  },
  liveRed: '#C83E34',
  liveRedBg: '#FEF1F0',
};

export const DARK_PALETTE: ColorPalette = {
  bgCanvas: '#0B0F17',          // Céu estrelado profundo
  bgSurface: '#131926',         // Cartão noturno suave
  bgWarm: '#1B2333',            // Superfície de apoio
  borderSubtle: '#222C40',
  borderStrong: '#303E59',
  textPrimary: '#F8F9FC',       // Branco estelar
  textSecondary: '#A8B1C2',
  textMuted: '#727C91',
  brandPrimary: '#E5C27D',      // Ouro Estelar
  brandPrimarySoft: 'rgba(229, 194, 125, 0.13)',
  brandGold: '#F2D69A',
  brandGoldSoft: 'rgba(242, 214, 154, 0.16)',
  skyTint: 'rgba(140, 182, 245, 0.14)',
  onBrandPrimary: '#12100C',
  bibleHighlight: 'rgba(229, 194, 125, 0.26)',
  tracks: {
    eles: { fg: '#92BCDA', bg: 'rgba(146, 188, 218, 0.13)' },
    elas: { fg: '#DFABA5', bg: 'rgba(223, 171, 165, 0.13)' },
    casal: { fg: '#E8C582', bg: 'rgba(232, 197, 130, 0.13)' },
    vigilia: { fg: '#9EC2A8', bg: 'rgba(158, 194, 168, 0.13)' },
  },
  liveRed: '#EC7268',
  liveRedBg: 'rgba(236, 114, 104, 0.16)',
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
  xxl: 28,
  xl: 22,
  lg: 16,
  md: 12,
  pill: 999,
};

export const SPACING = {
  xs: 6,
  sm: 12,
  md: 18,
  lg: 24,
  xl: 32,
};

export const SOFT_SHADOW = {
  shadowColor: '#8B7B5B',
  shadowOffset: { width: 0, height: 10 },
  shadowOpacity: 0.08,
  shadowRadius: 24,
  elevation: 3,
};

export const CELESTIAL_GLOW = {
  shadowColor: '#D8B268',
  shadowOffset: { width: 0, height: 10 },
  shadowOpacity: 0.2,
  shadowRadius: 26,
  elevation: 6,
};
