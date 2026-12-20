import { describe, expect, it } from "vitest";
import { COLORS } from "./colors";

function relativeLuminance(hex: string): number {
  const raw = hex.replace("#", "");
  const channels = [0, 2, 4].map((offset) => {
    const channel = parseInt(raw.slice(offset, offset + 2), 16) / 255;
    return channel <= 0.03928
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * channels[0]! + 0.7152 * channels[1]! + 0.0722 * channels[2]!;
}

function contrastRatio(foreground: string, background: string): number {
  const a = relativeLuminance(foreground);
  const b = relativeLuminance(background);
  const [hi, lo] = a > b ? [a, b] : [b, a];
  return (hi + 0.05) / (lo + 0.05);
}

describe("QSP lockup tokens", () => {
  it("uses interior samples from qsp-color.png", () => {
    expect(COLORS.dark.DEFAULT).toBe("#0a0e1a");
    expect(COLORS.ink.DEFAULT).toBe("#182038");
    expect(COLORS.gold.DEFAULT).toBe("#d4b924");
    expect(COLORS.gold[300]).toBe("#b08010");
    expect(COLORS.red.DEFAULT).toBe("#e02020");
    expect(COLORS.green.DEFAULT).toBe("#009040");
    expect(COLORS.paper.DEFAULT).toBe("#f2efe6");
    expect(COLORS.plate.DEFAULT).toBe("#ffffff");
  });

  it("does not expose lightBlue as a brand wash", () => {
    expect("lightBlue" in COLORS).toBe(false);
  });

  it("keeps ink readable on paper, on white plates, and on gold metal", () => {
    expect(
      contrastRatio(COLORS.ink.DEFAULT, COLORS.paper.DEFAULT)
    ).toBeGreaterThanOrEqual(4.5);
    expect(
      contrastRatio(COLORS.ink.DEFAULT, COLORS.plate.DEFAULT)
    ).toBeGreaterThanOrEqual(4.5);
    expect(
      contrastRatio(COLORS.ink.DEFAULT, COLORS.gold.DEFAULT)
    ).toBeGreaterThanOrEqual(4.5);
    expect(
      contrastRatio(COLORS.ink.DEFAULT, COLORS.gold[300])
    ).toBeGreaterThanOrEqual(4.5);
  });
});
