/**
 * ANSI Color and Style utilities for terminal output.
 * Provides type-safe color functions and style combinations.
 */
/** Available foreground colors */
export type ForegroundColor = 'black' | 'red' | 'green' | 'yellow' | 'blue' | 'magenta' | 'cyan' | 'white' | 'gray' | 'brightRed' | 'brightGreen' | 'brightYellow' | 'brightBlue' | 'brightMagenta' | 'brightCyan' | 'brightWhite';
/** Available background colors */
export type BackgroundColor = 'bgBlack' | 'bgRed' | 'bgGreen' | 'bgYellow' | 'bgBlue' | 'bgMagenta' | 'bgCyan' | 'bgWhite' | 'bgGray' | 'bgBrightRed' | 'bgBrightGreen' | 'bgBrightYellow' | 'bgBrightBlue' | 'bgBrightMagenta' | 'bgBrightCyan' | 'bgBrightWhite';
/** Available text styles */
export type TextStyle = 'bold' | 'dim' | 'italic' | 'underline' | 'blink' | 'inverse' | 'hidden' | 'strikethrough';
/**
 * Apply a foreground color to text
 * @param color - The color to apply
 * @param text - The text to colorize
 * @returns Colorized text with ANSI codes
 */
export declare function fg(color: ForegroundColor, text: string): string;
/**
 * Apply a background color to text
 * @param color - The background color to apply
 * @param text - The text to colorize
 * @returns Colorized text with ANSI codes
 */
export declare function bg(color: BackgroundColor, text: string): string;
/**
 * Apply a text style
 * @param style - The style to apply
 * @param text - The text to style
 * @returns Styled text with ANSI codes
 */
export declare function style(textStyle: TextStyle, text: string): string;
/**
 * Apply 256-color foreground
 * @param colorCode - Color code (0-255)
 * @param text - The text to colorize
 * @returns Colorized text
 */
export declare function fg256(colorCode: number, text: string): string;
/**
 * Apply 256-color background
 * @param colorCode - Color code (0-255)
 * @param text - The text to colorize
 * @returns Colorized text
 */
export declare function bg256(colorCode: number, text: string): string;
/**
 * Apply RGB foreground color (24-bit true color)
 * @param r - Red component (0-255)
 * @param g - Green component (0-255)
 * @param b - Blue component (0-255)
 * @param text - The text to colorize
 * @returns Colorized text
 */
export declare function fgRgb(r: number, g: number, b: number, text: string): string;
/**
 * Apply RGB background color (24-bit true color)
 * @param r - Red component (0-255)
 * @param g - Green component (0-255)
 * @param b - Blue component (0-255)
 * @param text - The text to colorize
 * @returns Colorized text
 */
export declare function bgRgb(r: number, g: number, b: number, text: string): string;
/**
 * Parse hex color string to RGB values
 * @param hex - Hex color string (with or without #)
 * @returns RGB tuple
 */
export declare function hexToRgb(hex: string): [number, number, number];
/**
 * Apply hex color as foreground
 * @param hex - Hex color string
 * @param text - The text to colorize
 * @returns Colorized text
 */
export declare function fgHex(hex: string, text: string): string;
/**
 * Apply hex color as background
 * @param hex - Hex color string
 * @param text - The text to colorize
 * @returns Colorized text
 */
export declare function bgHex(hex: string, text: string): string;
/**
 * Strip all ANSI codes from text
 * @param text - Text potentially containing ANSI codes
 * @returns Clean text without ANSI codes
 */
export declare function stripAnsi(text: string): string;
/**
 * Get visible length of text (excluding ANSI codes)
 * @param text - Text potentially containing ANSI codes
 * @returns Visible character count
 */
export declare function visibleLength(text: string): number;
/** Color utility object with chainable methods */
export declare const colors: {
    black: (text: string) => string;
    red: (text: string) => string;
    green: (text: string) => string;
    yellow: (text: string) => string;
    blue: (text: string) => string;
    magenta: (text: string) => string;
    cyan: (text: string) => string;
    white: (text: string) => string;
    gray: (text: string) => string;
    brightRed: (text: string) => string;
    brightGreen: (text: string) => string;
    brightYellow: (text: string) => string;
    brightBlue: (text: string) => string;
    brightMagenta: (text: string) => string;
    brightCyan: (text: string) => string;
    brightWhite: (text: string) => string;
    bgBlack: (text: string) => string;
    bgRed: (text: string) => string;
    bgGreen: (text: string) => string;
    bgYellow: (text: string) => string;
    bgBlue: (text: string) => string;
    bgMagenta: (text: string) => string;
    bgCyan: (text: string) => string;
    bgWhite: (text: string) => string;
    bold: (text: string) => string;
    dim: (text: string) => string;
    italic: (text: string) => string;
    underline: (text: string) => string;
    inverse: (text: string) => string;
    strikethrough: (text: string) => string;
    reset: string;
    stripAnsi: typeof stripAnsi;
    visibleLength: typeof visibleLength;
};
export default colors;
//# sourceMappingURL=colors.d.ts.map