export const POP_COLORS = {
  white: "#FFFFFF",
  black: "#101010",
  blue: "#2457FF",
  red: "#FF3535",
  yellow: "#FFD83D",
  grey: "#F3F3F3",
} as const;

export const POP_ACCENT_SEQUENCE = [
  POP_COLORS.blue,
  POP_COLORS.red,
  POP_COLORS.yellow,
] as const;

export function getPopAccent(index: number): string {
  return POP_ACCENT_SEQUENCE[Math.abs(index) % POP_ACCENT_SEQUENCE.length];
}

export function getPopAccentText(accentHex: string): string {
  return accentHex === POP_COLORS.yellow ? POP_COLORS.black : POP_COLORS.white;
}
