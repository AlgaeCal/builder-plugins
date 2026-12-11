const HEX_RE = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;
const RGB_RE = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i;

const toHex = (n) =>
  Math.max(0, Math.min(255, n)).toString(16).padStart(2, "0");

const VAR_RE = /^var\(/i;
const LIGHT_BACKGROUND_RE = /-(lightest|light|ultra-light)\b/;

/**
 * Normalizes a CSS color so values can be compared.
 * - hex / rgb(): lowercase 6-digit hex.
 * - var(--token, fallback): lowercase with whitespace removed.
 * Browsers serialize inline styles as rgb(), so values read back from the DOM
 * need to be converted before they can be compared with picker values.
 * Returns "" for anything it cannot parse (named colors, empty, etc).
 */
export const normalizeColor = (color) => {
  if (typeof color !== "string") return "";
  const value = color.trim();

  if (VAR_RE.test(value)) return value.replace(/\s+/g, "").toLowerCase();

  if (HEX_RE.test(value)) {
    const hex = value.slice(1).toLowerCase();
    return hex.length === 3
      ? `#${hex[0]}${hex[0]}${hex[1]}${hex[1]}${hex[2]}${hex[2]}`
      : `#${hex}`;
  }

  const rgb = new RegExp(RGB_RE).exec(value);
  if (rgb) return `#${toHex(+rgb[1])}${toHex(+rgb[2])}${toHex(+rgb[3])}`;

  return "";
};

export const getReadableTextColor = (background) => {
  const hex = normalizeColor(background);
  if (!hex) return "";
  const r = Number.parseInt(hex.slice(1, 3), 16);
  const g = Number.parseInt(hex.slice(3, 5), 16);
  const b = Number.parseInt(hex.slice(5, 7), 16);
  // Perceived luminance (ITU-R BT.601)
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.6 ? "#222222" : "#ffffff";
};

export const getHighlightTextColor = (background) => {
  const value = normalizeColor(background);
  if (VAR_RE.test(value)) {
    return LIGHT_BACKGROUND_RE.test(value.split(",")[0])
      ? "var(--color-text-neutral-darkest, #222)"
      : "var(--color-text-neutral-lightest, #fff)";
  }
  return getReadableTextColor(value);
};
