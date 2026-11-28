export const colors = {
  bg: '#F5F6F8',
  surface: '#FFFFFF',
  border: '#E6E8EC',
  borderStrong: '#D8DBE2',
  text: '#1A1D26',
  textSecondary: '#5C6370',
  textMuted: '#8B929E',
  primary: '#2563EB',
  primarySoft: '#EFF4FF',
  danger: '#DC2626',
  dangerSoft: '#FEF2F2',
  success: '#16A34A',
  successSoft: '#F0FDF4',
  overdue: '#B91C1C',
  priority: {
    High: '#DC2626',
    Medium: '#D97706',
    Low: '#2563EB',
  },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
};

export const typography = {
  title: { fontSize: 28, fontWeight: '700', letterSpacing: -0.4, color: colors.text },
  h1: { fontSize: 22, fontWeight: '700', letterSpacing: -0.3, color: colors.text },
  h2: { fontSize: 17, fontWeight: '600', color: colors.text },
  body: { fontSize: 15, fontWeight: '400', color: colors.text, lineHeight: 22 },
  bodyMed: { fontSize: 15, fontWeight: '500', color: colors.text },
  caption: { fontSize: 13, fontWeight: '400', color: colors.textSecondary, lineHeight: 18 },
  label: { fontSize: 12, fontWeight: '600', color: colors.textMuted, letterSpacing: 0.3 },
  button: { fontSize: 15, fontWeight: '600', color: '#FFFFFF' },
};
