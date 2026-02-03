"use strict";
/**
 * ANSI Color and Style utilities for terminal output.
 * Provides type-safe color functions and style combinations.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.colors = void 0;
exports.fg = fg;
exports.bg = bg;
exports.style = style;
exports.fg256 = fg256;
exports.bg256 = bg256;
exports.fgRgb = fgRgb;
exports.bgRgb = bgRgb;
exports.hexToRgb = hexToRgb;
exports.fgHex = fgHex;
exports.bgHex = bgHex;
exports.stripAnsi = stripAnsi;
exports.visibleLength = visibleLength;
/** ANSI escape code prefix */
const ESC = '\x1b[';
const RESET = `${ESC}0m`;
/** ANSI codes for foreground colors */
const FG_CODES = {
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
const BG_CODES = {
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
const STYLE_CODES = {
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
function fg(color, text) {
    const code = FG_CODES[color];
    return `${ESC}${code}m${text}${RESET}`;
}
/**
 * Apply a background color to text
 * @param color - The background color to apply
 * @param text - The text to colorize
 * @returns Colorized text with ANSI codes
 */
function bg(color, text) {
    const code = BG_CODES[color];
    return `${ESC}${code}m${text}${RESET}`;
}
/**
 * Apply a text style
 * @param style - The style to apply
 * @param text - The text to style
 * @returns Styled text with ANSI codes
 */
function style(textStyle, text) {
    const codes = STYLE_CODES[textStyle];
    return `${ESC}${codes.open}m${text}${ESC}${codes.close}m`;
}
/**
 * Apply 256-color foreground
 * @param colorCode - Color code (0-255)
 * @param text - The text to colorize
 * @returns Colorized text
 */
function fg256(colorCode, text) {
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
function bg256(colorCode, text) {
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
function fgRgb(r, g, b, text) {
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
function bgRgb(r, g, b, text) {
    validateRgbComponent(r, 'r');
    validateRgbComponent(g, 'g');
    validateRgbComponent(b, 'b');
    return `${ESC}48;2;${r};${g};${b}m${text}${RESET}`;
}
/**
 * Validate RGB component value
 */
function validateRgbComponent(value, name) {
    if (value < 0 || value > 255 || !Number.isInteger(value)) {
        throw new RangeError(`RGB component '${name}' must be an integer between 0 and 255, got ${value}`);
    }
}
/**
 * Parse hex color string to RGB values
 * @param hex - Hex color string (with or without #)
 * @returns RGB tuple
 */
function hexToRgb(hex) {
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
function fgHex(hex, text) {
    const [r, g, b] = hexToRgb(hex);
    return fgRgb(r, g, b, text);
}
/**
 * Apply hex color as background
 * @param hex - Hex color string
 * @param text - The text to colorize
 * @returns Colorized text
 */
function bgHex(hex, text) {
    const [r, g, b] = hexToRgb(hex);
    return bgRgb(r, g, b, text);
}
/**
 * Strip all ANSI codes from text
 * @param text - Text potentially containing ANSI codes
 * @returns Clean text without ANSI codes
 */
function stripAnsi(text) {
    // eslint-disable-next-line no-control-regex
    return text.replace(/\x1b\[[0-9;]*m/g, '');
}
/**
 * Get visible length of text (excluding ANSI codes)
 * @param text - Text potentially containing ANSI codes
 * @returns Visible character count
 */
function visibleLength(text) {
    return stripAnsi(text).length;
}
/** Color utility object with chainable methods */
exports.colors = {
    // Foreground colors
    black: (text) => fg('black', text),
    red: (text) => fg('red', text),
    green: (text) => fg('green', text),
    yellow: (text) => fg('yellow', text),
    blue: (text) => fg('blue', text),
    magenta: (text) => fg('magenta', text),
    cyan: (text) => fg('cyan', text),
    white: (text) => fg('white', text),
    gray: (text) => fg('gray', text),
    brightRed: (text) => fg('brightRed', text),
    brightGreen: (text) => fg('brightGreen', text),
    brightYellow: (text) => fg('brightYellow', text),
    brightBlue: (text) => fg('brightBlue', text),
    brightMagenta: (text) => fg('brightMagenta', text),
    brightCyan: (text) => fg('brightCyan', text),
    brightWhite: (text) => fg('brightWhite', text),
    // Background colors
    bgBlack: (text) => bg('bgBlack', text),
    bgRed: (text) => bg('bgRed', text),
    bgGreen: (text) => bg('bgGreen', text),
    bgYellow: (text) => bg('bgYellow', text),
    bgBlue: (text) => bg('bgBlue', text),
    bgMagenta: (text) => bg('bgMagenta', text),
    bgCyan: (text) => bg('bgCyan', text),
    bgWhite: (text) => bg('bgWhite', text),
    // Styles
    bold: (text) => style('bold', text),
    dim: (text) => style('dim', text),
    italic: (text) => style('italic', text),
    underline: (text) => style('underline', text),
    inverse: (text) => style('inverse', text),
    strikethrough: (text) => style('strikethrough', text),
    // Utilities
    reset: RESET,
    stripAnsi,
    visibleLength,
};
exports.default = exports.colors;
//# sourceMappingURL=colors.js.map