import { normalizeColor, getHighlightTextColor } from "../src/utils/color";

describe("normalizeColor", () => {
  it("should expand 3 digit hex values", () => {
    expect(normalizeColor("#abc")).toBe("#aabbcc");
  });

  it("should convert rgb() values read back from the DOM to hex", () => {
    expect(normalizeColor("rgb(2, 125, 97)")).toBe("#027d61");
  });

  it("should ignore whitespace and case in token references", () => {
    expect(normalizeColor("var( --Color-Text-Secondary-Dark , #2369B4 )")).toBe(
      "var(--color-text-secondary-dark,#2369b4)",
    );
  });

  it("should return an empty string for values it cannot parse", () => {
    expect(normalizeColor("rebeccapurple")).toBe("");
  });
});

describe("getHighlightTextColor", () => {
  it("should use light text on a dark token background", () => {
    expect(
      getHighlightTextColor("var(--color-background-secondary-dark, #2369b4)"),
    ).toBe("var(--color-text-neutral-lightest, #fff)");
  });

  it("should use dark text on a lightest token background", () => {
    expect(
      getHighlightTextColor(
        "var(--color-background-secondary-lightest, #d7ecf8)",
      ),
    ).toBe("var(--color-text-neutral-darkest, #222)");
  });

  it("should use dark text on a light token background", () => {
    expect(
      getHighlightTextColor("var(--color-background-secondary-light, #b1d9ef)"),
    ).toBe("var(--color-text-neutral-darkest, #222)");
  });

  it("should pick text color from luminance for a legacy hex background", () => {
    expect(getHighlightTextColor("#f4f4f4")).toBe("#222222");
  });

  it("should return an empty string when the background is unknown", () => {
    expect(getHighlightTextColor("rebeccapurple")).toBe("");
  });
});
