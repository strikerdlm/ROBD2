/**
 * Box drawing utilities for creating bordered boxes and panels.
 * Supports multiple border styles and text alignment.
 */
/** Box border style characters */
export interface BoxChars {
    readonly topLeft: string;
    readonly topRight: string;
    readonly bottomLeft: string;
    readonly bottomRight: string;
    readonly horizontal: string;
    readonly vertical: string;
    readonly leftT: string;
    readonly rightT: string;
    readonly topT: string;
    readonly bottomT: string;
    readonly cross: string;
}
/** Built-in box styles */
export type BoxStyle = 'single' | 'double' | 'round' | 'bold' | 'doubleSingle' | 'singleDouble' | 'classic' | 'arrow' | 'none';
/** Box styles configuration */
declare const BOX_STYLES: Record<BoxStyle, BoxChars>;
/** Text alignment options */
export type TextAlign = 'left' | 'center' | 'right';
/** Box configuration options */
export interface BoxOptions {
    readonly style?: BoxStyle | BoxChars;
    readonly padding?: number | {
        top?: number;
        right?: number;
        bottom?: number;
        left?: number;
    };
    readonly margin?: number | {
        top?: number;
        right?: number;
        bottom?: number;
        left?: number;
    };
    readonly width?: number;
    readonly align?: TextAlign;
    readonly title?: string;
    readonly titleAlign?: TextAlign;
    readonly borderColor?: (text: string) => string;
    readonly titleColor?: (text: string) => string;
}
/**
 * Pad text to specified width with alignment
 * @param text - Text to pad
 * @param width - Target width
 * @param align - Text alignment
 * @returns Padded text
 */
export declare function alignText(text: string, width: number, align?: TextAlign): string;
/**
 * Wrap text to specified width
 * @param text - Text to wrap
 * @param width - Maximum line width
 * @returns Array of wrapped lines
 */
export declare function wrapText(text: string, width: number): string[];
/**
 * Create a box around text content
 * @param content - Text content (string or array of lines)
 * @param options - Box configuration options
 * @returns Rendered box as string
 */
export declare function box(content: string | string[], options?: BoxOptions): string;
/**
 * Create a horizontal divider line
 * @param width - Width of the divider
 * @param style - Box style to use for characters
 * @param char - Override character (uses style's horizontal by default)
 * @returns Divider string
 */
export declare function divider(width: number, style?: BoxStyle, char?: string): string;
/**
 * Create a labeled divider with text
 * @param text - Label text
 * @param width - Total width
 * @param style - Box style
 * @param align - Label alignment
 * @returns Labeled divider string
 */
export declare function labeledDivider(text: string, width: number, style?: BoxStyle, align?: TextAlign): string;
/** Export box styles for external use */
export { BOX_STYLES };
declare const _default: {
    box: typeof box;
    divider: typeof divider;
    labeledDivider: typeof labeledDivider;
    alignText: typeof alignText;
    wrapText: typeof wrapText;
    BOX_STYLES: Record<BoxStyle, BoxChars>;
};
export default _default;
//# sourceMappingURL=box.d.ts.map