/**
 * ARC Tech Official Visual Identity Tokens
 * Brand: @arctech.ye | حلول برمجية
 */

export const colors = {
  // Midnight Navy (Dark Surface)
  navyBase: '#101C2D',
  navyDeep: '#0B1523',
  navyMid: '#172940',
  navyElevated: '#1C314C',
  textOnDark: '#F5F2EA',
  textSecondaryOnDark: '#A7B6C8',

  // Warm Ivory (Light Surface)
  creamBase: '#F3F0E8',
  creamBright: '#FAF7F1',
  creamWarm: '#EAE2D3',
  textOnLight: '#101C2D',
  textSecondaryOnLight: '#516075',

  // Signature Copper (Accent)
  orangeCore: '#D66A3C',
  orangeBright: '#EE9466',
  orangeDeep: '#B04920',
} as const;

export const typography = {
  arabicFont: "'IBM Plex Sans Arabic', sans-serif",
  latinFont: "'Plus Jakarta Sans', sans-serif",
} as const;

export type SurfaceMode = 'navy' | 'ivory';

export const surfaceThemes: Record<
  SurfaceMode,
  {
    bg: string;
    bgElevated: string;
    text: string;
    textSecondary: string;
    border: string;
    accent: string;
    accentGlow: string;
  }
> = {
  navy: {
    bg: colors.navyBase,
    bgElevated: colors.navyMid,
    text: colors.textOnDark,
    textSecondary: colors.textSecondaryOnDark,
    border: 'rgba(245, 242, 234, 0.14)',
    accent: colors.orangeCore,
    accentGlow: colors.orangeBright,
  },
  ivory: {
    bg: colors.creamBase,
    bgElevated: colors.creamBright,
    text: colors.textOnLight,
    textSecondary: colors.textSecondaryOnLight,
    border: 'rgba(16, 28, 45, 0.14)',
    accent: colors.orangeCore,
    accentGlow: colors.orangeDeep,
  },
};
