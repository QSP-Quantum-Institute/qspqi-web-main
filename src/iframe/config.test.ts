import { describe, expect, it } from "vitest";
import { originFromUrl } from "./config";

describe("originFromUrl", () => {
  it("returns the origin of a valid HIOXX URL", () => {
    expect(originFromUrl("http://localhost:5174/")).toBe("http://localhost:5174");
    expect(
      originFromUrl("https://qsp-quantum-institute.github.io/qspqi-web-hioxx/")
    ).toBe("https://qsp-quantum-institute.github.io");
  });

  it("returns null for an invalid URL", () => {
    expect(originFromUrl("")).toBeNull();
    expect(originFromUrl("not-a-url")).toBeNull();
  });
});
