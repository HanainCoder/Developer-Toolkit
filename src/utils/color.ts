export interface RGB {
  r: number;
  g: number;
  b: number;
}

export interface HSL {
  h: number;
  s: number;
  l: number;
}

export interface ColorValues {
  hex: string;
  rgb: RGB;
  hsl: HSL;
}

export function normalizeHex(hex: string): string {
  let value = hex.trim().replace(/^#/, "");

  if (value.length === 3) {
    value = value
      .split("")
      .map((char) => char + char)
      .join("");
  }

  return `#${value.toUpperCase()}`;
}

export function isValidHex(hex: string): boolean {
  const value = hex.trim().replace(/^#/, "");

  return (
    /^[0-9A-Fa-f]{3}$/.test(value) ||
    /^[0-9A-Fa-f]{6}$/.test(value)
  );
}

export function hexToRgb(hex: string): RGB {
  const normalized = normalizeHex(hex);

  return {
    r: parseInt(normalized.slice(1, 3), 16),
    g: parseInt(normalized.slice(3, 5), 16),
    b: parseInt(normalized.slice(5, 7), 16),
  };
}

export function rgbToHex({
  r,
  g,
  b,
}: RGB): string {
  const toHex = (value: number) =>
    Math.max(0, Math.min(255, Math.round(value)))
      .toString(16)
      .padStart(2, "0");

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

export function rgbToHsl({
  r,
  g,
  b,
}: RGB): HSL {
  const red = r / 255;
  const green = g / 255;
  const blue = b / 255;

  const max = Math.max(red, green, blue);
  const min = Math.min(red, green, blue);

  let h = 0;
  let s = 0;

  const l = (max + min) / 2;

  if (max !== min) {
    const difference = max - min;

    s =
      l > 0.5
        ? difference / (2 - max - min)
        : difference / (max + min);

    switch (max) {
      case red:
        h =
          (green - blue) / difference +
          (green < blue ? 6 : 0);
        break;

      case green:
        h =
          (blue - red) / difference + 2;
        break;

      case blue:
        h =
          (red - green) / difference + 4;
        break;
    }

    h /= 6;
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

export function hslToRgb({
  h,
  s,
  l,
}: HSL): RGB {
  const hue = h / 360;
  const saturation = s / 100;
  const lightness = l / 100;

  if (saturation === 0) {
    const value = Math.round(lightness * 255);

    return {
      r: value,
      g: value,
      b: value,
    };
  }

  const hueToRgb = (
    p: number,
    q: number,
    t: number,
  ): number => {
    let adjusted = t;

    if (adjusted < 0) adjusted += 1;
    if (adjusted > 1) adjusted -= 1;

    if (adjusted < 1 / 6) {
      return p + (q - p) * 6 * adjusted;
    }

    if (adjusted < 1 / 2) {
      return q;
    }

    if (adjusted < 2 / 3) {
      return (
        p +
        (q - p) *
          (2 / 3 - adjusted) *
          6
      );
    }

    return p;
  };

  const q =
    lightness < 0.5
      ? lightness * (1 + saturation)
      : lightness +
        saturation -
        lightness * saturation;

  const p = 2 * lightness - q;

  return {
    r: Math.round(
      hueToRgb(p, q, hue + 1 / 3) * 255,
    ),
    g: Math.round(
      hueToRgb(p, q, hue) * 255,
    ),
    b: Math.round(
      hueToRgb(p, q, hue - 1 / 3) * 255,
    ),
  };
}

export function getColorValues(
  hex: string,
): ColorValues {
  const normalizedHex = normalizeHex(hex);
  const rgb = hexToRgb(normalizedHex);
  const hsl = rgbToHsl(rgb);

  return {
    hex: normalizedHex,
    rgb,
    hsl,
  };
}