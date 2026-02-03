/**
 * ANSI Color and Style utilities for terminal output.
 * Provides type-safe color functions and style combinations.
 */

/** ANSI escape code prefix */
const ESC = '\x1b[';
const RESET = `${ESC}0m`;

/** Available foreground colors */
export type ForegroundColor =
  | 'black'
  | 'red'
  | 'green'
  | 'yellow'
  | 'blue'
  | 'magenta'
  | 'cyan'
  | 'white'
  | 'gray'
  | 'brightRed'
  | 'brightGreen'
  | 'brightYellow'
  | 'brightBlue'
  | 'brightMagenta'
  | 'brightCyan'
  | 'brightWhite';

/** Available background colors */
export type BackgroundColor =
  | 'bgBlack'
  | 'bgRed'
  | 'bgGreen'
  | 'bgYellow'
  | 'bgBlue'
  | 'bgMagenta'
  | 'bgCyan'
  | 'bgWhite'
  | 'bgGray'
  | 'bgBrightRed'
  | 'bgBrightGreen'
  | 'bgBrightYellow'
  | 'bgBrightBlue'
  | 'bgBrightMagenta'
  | 'bgBrightCyan'
  | 'bgBrightWhite';

/** Available text styles */
export type TextStyle = 'bold' | 'dim' | 'italic' | 'underline' | 'blink' | 'inverse' | 'hidden' | 'strikethrough';

/** ANSI codes for foreground colors */
const FG_CODES: Record<ForegroundColor, number> = {
  black: 30,
  red: 31,
  green: 32,
  yellow: 33,
  blue: 34,
  magenta: 35,
  cyan: 36,
  white: 37,
  gray: 90,
  brightRed: 91,
  brightGreen: 92,
  brightYellow: 93,
  brightBlue: 94,
  brightMagenta: 95,
  brightCyan: 96,
  brightWhite: 97,
};

/** ANSI codes for background colors */
const BG_CODES: Record<BackgroundColor, number> = {
  bgBlack: 40,
  bgRed: 41,
  bgGreen: 42,
  bgYellow: 43,
  bgBlue: 44,
  bgMagenta: 45,
  bgCyan: 46,
  bgWhite: 47,
  bgGray: 100,
  bgBrightRed: 101,
  bgBrightGreen: 102,
  bgBrightYellow: 103,
  bgBrightBlue: 104,
  bgBrightMagenta: 105,
  bgBrightCyan: 106,
  bgBrightWhite: 107,
};

/** ANSI codes for text styles */
const STYLE_CODES: Record<TextStyle, { open: number; close: number }> = {
  bold: { open: 1, close: 22 },
  dim: { open: 2, close: 22 },
  italic: { open: 3, close: 23 },
  underline: { open: 4, close: 24 },
  blink: { open: 5, close: 25 },
  inverse: { open: 7, close: 27 },
  hidden: { open: 8, close: 28 },
  strikethrough: { open: 9, close: 29 },
};

/**
 * Apply a foreground color to text
 * @param color - The color to apply
 * @param text - The text to colorize
 * @returns Colorized text with ANSI codes
 */
export function fg(color: ForegroundColor, text: string): string {
  const code = FG_CODES[color];
  return `${ESC}${code}m${text}${RESET}`;
}

/**
 * Apply a background color to text
 * @param color - The background color to apply
 * @param text - The text to colorize
 * @returns Colorized text with ANSI codes
 */
export function bg(color: BackgroundColor, text: string): string {
  const code = BG_CODES[color];
  return `${ESC}${code}m${text}${RESET}`;
}

/**
 * Apply a text style
 * @param style - The style to apply
 * @param text - The text to style
 * @returns Styled text with ANSI codes
 */
export function style(textStyle: TextStyle, text: string): string {
  const codes = STYLE_CODES[textStyle];
  return `${ESC}${codes.open}m${text}${ESC}${codes.close}m`;
}

/**
 * Apply 256-color foreground
 * @param colorCode - Color code (0-255)
 * @param text - The text to colorize
 * @returns Colorized text
 */
export function fg256(colorCode: number, text: string): string {
  if (colorCode < 0 || colorCode > 255) {
    throw new RangeError(`Color code must be between 0 and 255, got ${colorCode}`);
  }
  return `${ESC}38;5;${colorCode}m${text}${RESET}`;
}

/**
 * Apply 256-color background
 * @param colorCode - Color code (0-255)
 * @param text - The text to colorize
 * @returns Colorized text
 */
export function bg256(colorCode: number, text: string): string {
  if (colorCode < 0 || colorCode > 255) {
    throw new RangeError(`Color code must be between 0 and 255, got ${colorCode}`);
  }
  return `${ESC}48;5;${colorCode}m${text}${RESET}`;
}

/**
 * Apply RGB foreground color (24-bit true color)
 * @param r - Red component (0-255)
 * @param g - Green component (0-255)
 * @param b - Blue component (0-255)
 * @param text - The text to colorize
 * @returns Colorized text
 */
export function fgRgb(r: number, g: number, b: number, text: string): string {
  validateRgbComponent(r, 'r');
  validateRgbComponent(g, 'g');
  validateRgbComponent(b, 'b');
  return `${ESC}38;2;${r};${g};${b}m${text}${RESET}`;
}

/**
 * Apply RGB background color (24-bit true color)
 * @param r - Red component (0-255)
 * @param g - Green component (0-255)
 * @param b - Blue component (0-255)
 * @param text - The text to colorize
 * @returns Colorized text
 */
export function bgRgb(r: number, g: number, b: number, text: string): string {
  validateRgbComponent(r, 'r');
  validateRgbComponent(g, 'g');
  validateRgbComponent(b, 'b');
  return `${ESC}48;2;${r};${g};${b}m${text}${RESET}`;
}

/**
 * Validate RGB component value
 */
function validateRgbComponent(value: number, name: string): void {
  if (value < 0 || value > 255 || !Number.isInteger(value)) {
    throw new RangeError(`RGB component '${name}' must be an integer between 0 and 255, got ${value}`);
  }
}

/**
 * Parse hex color string to RGB values
 * @param hex - Hex color string (with or without #)
 * @returns RGB tuple
 */
export function hexToRgb(hex: string): [number, number, number] {
  const cleanHex = hex.replace(/^#/, '');
  if (!/^[0-9A-Fa-f]{6}$/.test(cleanHex)) {
    throw new Error(`Invalid hex color: ${hex}`);
  }
  const r = parseInt(cleanHex.slice(0, 2), 16);
  const g = parseInt(cleanHex.slice(2, 4), 16);
  const b = parseInt(cleanHex.slice(4, 6), 16);
  return [r, g, b];
}

/**
 * Apply hex color as foreground
 * @param hex - Hex color string
 * @param text - The text to colorize
 * @returns Colorized text
 */
export function fgHex(hex: string, text: string): string {
  const [r, g, b] = hexToRgb(hex);
  return fgRgb(r, g, b, text);
}

/**
 * Apply hex color as background
 * @param hex - Hex color string
 * @param text - The text to colorize
 * @returns Colorized text
 */
export function bgHex(hex: string, text: string): string {
  const [r, g, b] = hexToRgb(hex);
  return bgRgb(r, g, b, text);
}

/**
 * Strip all ANSI codes from text
 * @param text - Text potentially containing ANSI codes
 * @returns Clean text without ANSI codes
 */
export function stripAnsi(text: string): string {
  // eslint-disable-next-line no-control-regex
  return text.replace(/\x1b\[[0-9;]*m/g, '');
}

/**
 * Get visible length of text (excluding ANSI codes)
 * @param text - Text potentially containing ANSI codes
 * @returns Visible character count
 */
export function visibleLength(text: string): number {
  return stripAnsi(text).length;
}

/** Color utility object with chainable methods */
export const colors = {
  // Foreground colors
  black: (text: string): string => fg('black', text),
  red: (text: string): string => fg('red', text),
  green: (text: string): string => fg('green', text),
  yellow: (text: string): string => fg('yellow', text),
  blue: (text: string): string => fg('blue', text),
  magenta: (text: string): string => fg('magenta', text),
  cyan: (text: string): string => fg('cyan', text),
  white: (text: string): string => fg('white', text),
  gray: (text: string): string => fg('gray', text),
  brightRed: (text: string): string => fg('brightRed', text),
  brightGreen: (text: string): string => fg('brightGreen', text),
  brightYellow: (text: string): string => fg('brightYellow', text),
  brightBlue: (text: string): string => fg('brightBlue', text),
  brightMagenta: (text: string): string => fg('brightMagenta', text),
  brightCyan: (text: string): string => fg('brightCyan', text),
  brightWhite: (text: string): string => fg('brightWhite', text),

  // Background colors
  bgBlack: (text: string): string => bg('bgBlack', text),
  bgRed: (text: string): string => bg('bgRed', text),
  bgGreen: (text: string): string => bg('bgGreen', text),
  bgYellow: (text: string): string => bg('bgYellow', text),
  bgBlue: (text: string): string => bg('bgBlue', text),
  bgMagenta: (text: string): string => bg('bgMagenta', text),
  bgCyan: (text: string): string => bg('bgCyan', text),
  bgWhite: (text: string): string => bg('bgWhite', text),

  // Styles
  bold: (text: string): string => style('bold', text),
  dim: (text: string): string => style('dim', text),
  italic: (text: string): string => style('italic', text),
  underline: (text: string): string => style('underline', text),
  inverse: (text: string): string => style('inverse', text),
  strikethrough: (text: string): string => style('strikethrough', text),

  // Utilities
  reset: RESET,
  stripAnsi,
  visibleLength,
};

export default colors;
