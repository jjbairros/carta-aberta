// ============================================================================
// CARTA ABERTA — DESIGN SYSTEM "LUZ & SILÊNCIO" (Clean, Arejado e Luminoso)
// - Dia: Marfim Puro, Folha Branca, Sombras de Seda e Ouro Antigo
// - Noite: Noite Estrelada Quarta Vigília e Luz de Vela Dourada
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
  bgCanvas: '#FCFBF8',          // Marfim quase branco — super limpo e sereno
  bgSurface: '#FFFFFF',         // Cartão branco puro com sombra etérea
  bgWarm: '#F5F1EA',            // Linho delicado para chips e inputs
  borderSubtle: '#EFEAE1',      // Hairline quase invisível
  borderStrong: '#E2D8C8',
  textPrimary: '#1A1613',       // Tinta profunda e nítida
  textSecondary: '#6A5F55',     // Sépia leve
  textMuted: '#9B9086',         // Cinza suave
  brandPrimary: '#9A6F34',      // Ouro Antigo nobre
  brandPrimarySoft: 'rgba(154, 111, 52, 0.09)',
  brandGold: '#C89E59',
  brandGoldSoft: 'rgba(200, 158, 89, 0.15)',
  onBrandPrimary: '#FFFFFF',
  bibleHighlight: 'rgba(244, 214, 118, 0.38)',
  tracks: {
    eles: { fg: '#354E5C', bg: '#EFF3F6' },
    elas: { fg: '#8F5A54', bg: '#F8F0EF' },
    casal: { fg: '#926932', bg: '#F7F1E7' },
    vigilia: { fg: '#4D5E46', bg: '#F0F4EE' },
  },
  liveRed: '#C43D32',
  liveRedBg: '#FDF0EF',
};

export const DARK_PALETTE: ColorPalette = {
  bgCanvas: '#0C0F14',          // Noite serena Quarta Vigília
  bgSurface: '#141922',         // Cartão aveludado
  bgWarm: '#1C222E',            // Superfície de apoio
  borderSubtle: '#222936',      // Hairline sutil
  borderStrong: '#30394A',
  textPrimary: '#F7F3EC',       // Pergaminho iluminado
  textSecondary: '#A8A096',
  textMuted: '#736E68',
  brandPrimary: '#DFB977',      // Luz Dourada
  brandPrimarySoft: 'rgba(223, 185, 119, 0.13)',
  brandGold: '#ECCB8E',
  brandGoldSoft: 'rgba(236, 203, 142, 0.16)',
  onBrandPrimary: '#12100C',
  bibleHighlight: 'rgba(223, 185, 119, 0.24)',
  tracks: {
    eles: { fg: '#8EB5CA', bg: 'rgba(142, 181, 202, 0.12)' },
    elas: { fg: '#D6A49E', bg: 'rgba(214, 164, 158, 0.12)' },
    casal: { fg: '#DFB977', bg: 'rgba(223, 185, 119, 0.13)' },
    vigilia: { fg: '#A0B894', bg: 'rgba(160, 184, 148, 0.12)' },
  },
  liveRed: '#E76F65',
  liveRedBg: 'rgba(231, 111, 101, 0.15)',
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
  shadowColor: '#1E160F',
  shadowOffset: { width: 0, height: 10 },
  shadowOpacity: 0.055,
  shadowRadius: 24,
  elevation: 3,
};
