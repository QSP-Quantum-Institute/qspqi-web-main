/**
 * Paleta QSP Quantum Institute, muestreada del lockup color
 * (`src/assets/logos/qsp-color.png`). Duplicada a propósito respecto a HIOXX.
 *
 * Roles in the shipped paper UI (see docs/DESIGN.md):
 * - paper: white page, header, iframe, and loader ground (`#ffffff`)
 * - plate: white nested wells (featured cálculo); ink for reading
 * - ink: body, chrome word `QSP`, CTA label
 * - gold: metal — primary capsule fill, 1px hairlines, focus. Not plates, not 16px text.
 * - gold.300: bronze hover on the capsule
 * - dark: ink-adjacent only; never a page fill
 * - red: lockup bar; 2px kicker punctuation
 * - green: outer ring of the mark only; not UI chrome
 * lightBlue is not a brand wash.
 */
export const COLORS = {
  dark: {
    DEFAULT: "#0a0e1a",
    50: "#1a1f2e",
    100: "#2a2f3e",
    200: "#3a3f4e",
    300: "#4a4f5e",
  },
  ink: {
    DEFAULT: "#182038",
  },
  gold: {
    DEFAULT: "#d4b924",
    50: "#f0d878",
    100: "#e8c860",
    200: "#d4b924",
    300: "#b08010",
    400: "#8a640c",
  },
  red: {
    DEFAULT: "#e02020",
    50: "#f5c2c9",
    100: "#ee7a80",
    200: "#e02020",
    300: "#b81818",
    400: "#8c1212",
  },
  green: {
    DEFAULT: "#009040",
    50: "#8ad4a8",
    100: "#3fb06c",
    200: "#009040",
    300: "#006b30",
    400: "#004820",
  },
  paper: {
    DEFAULT: "#ffffff",
  },
  plate: {
    DEFAULT: "#ffffff",
  },
} as const;

export type ColorKey = keyof typeof COLORS;
export type ColorShade = "DEFAULT" | "50" | "100" | "200" | "300" | "400";
