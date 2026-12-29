// Palette: Tokyo Night. Typography and shapes follow itsjuanwoo.vercel.app.
export const colors = {
  bg: '#1a1b26',
  surface: '#24283b',
  raised: '#292e42',
  paper: '#3b4261',
  ink: '#c0caf5',
  muted: '#9aa5ce',
  accent: '#7aa2f7',
  onAccent: '#1a1b26',
  good: '#9ece6a',
  warn: '#e0af68',
  bad: '#f7768e',
  mastery: '#bb9af7',
} as const;

export const spacing = { sm: 8, md: 16, lg: 24 } as const;

export const radius = { card: 28, pill: 999 } as const;

// Each weight is its own family; loaded in src/app/_layout.tsx.
export const fonts = {
  body: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  mono: 'GeistMono_400Regular',
} as const;

export const text = {
  title: { fontFamily: fonts.semibold, fontSize: 36, lineHeight: 40, letterSpacing: -0.9, color: colors.ink },
  heading: { fontFamily: fonts.semibold, fontSize: 20, letterSpacing: -0.4, color: colors.ink },
  body: { fontFamily: fonts.body, fontSize: 16, lineHeight: 24, color: colors.muted },
  label: { fontFamily: fonts.mono, fontSize: 12, letterSpacing: 1, color: colors.muted },
} as const;
