/**
 * Animated spinner component for indicating loading/processing states.
 * Supports multiple spinner styles and customization options.
 */
/** Spinner animation frames */
export interface SpinnerFrames {
    readonly frames: readonly string[];
    readonly interval: number;
}
/** Built-in spinner styles */
export type SpinnerStyle = 'dots' | 'dots2' | 'dots3' | 'line' | 'pipe' | 'star' | 'star2' | 'flip' | 'bounce' | 'box' | 'clock' | 'earth' | 'moon' | 'runner' | 'triangle' | 'arc' | 'circle' | 'squareCorners' | 'circleHalves' | 'arrow';
/** Spinner style definitions */
declare const SPINNER_STYLES: Record<SpinnerStyle, SpinnerFrames>;
/** Spinner configuration options */
export interface SpinnerOptions {
    readonly style?: SpinnerStyle | SpinnerFrames;
    readonly text?: string;
    readonly color?: (text: string) => string;
    readonly textColor?: (text: string) => string;
    readonly prefixText?: string;
    readonly suffixText?: string;
    readonly stream?: NodeJS.WriteStream;
}
/**
 * Creates and manages an animated spinner
 */
export declare class Spinner {
    private readonly frames;
    private readonly interval;
    private readonly color;
    private readonly textColor;
    private readonly prefixText;
    private text;
    private suffixText;
    private timerId;
    private state;
    private isSpinning;
    /**
     * Create a new spinner instance
     * @param options - Spinner configuration
     */
    constructor(options?: SpinnerOptions);
    /**
     * Start the spinner animation
     * @param text - Optional text to display (overrides constructor text)
     * @returns this for chaining
     */
    start(text?: string): this;
    /**
     * Stop the spinner and optionally show a final message
     * @param finalText - Optional final text to display
     * @param symbol - Optional symbol to show instead of spinner
     * @returns this for chaining
     */
    stop(finalText?: string, symbol?: string): this;
    /**
     * Stop with success indication
     * @param text - Success message
     * @returns this for chaining
     */
    succeed(text?: string): this;
    /**
     * Stop with failure indication
     * @param text - Failure message
     * @returns this for chaining
     */
    fail(text?: string): this;
    /**
     * Stop with warning indication
     * @param text - Warning message
     * @returns this for chaining
     */
    warn(text?: string): this;
    /**
     * Stop with info indication
     * @param text - Info message
     * @returns this for chaining
     */
    info(text?: string): this;
    /**
     * Update the spinner text
     * @param text - New text to display
     * @returns this for chaining
     */
    setText(text: string): this;
    /**
     * Update the suffix text
     * @param suffix - New suffix text
     * @returns this for chaining
     */
    setSuffix(suffix: string): this;
    /**
     * Check if spinner is currently spinning
     * @returns True if spinning
     */
    get spinning(): boolean;
    /**
     * Get elapsed time since start
     * @returns Elapsed milliseconds or 0 if not started
     */
    get elapsed(): number;
    /**
     * Advance to next frame
     */
    private tick;
    /**
     * Render current frame
     */
    private render;
}
/**
 * Create and start a spinner with given text
 * @param text - Spinner text
 * @param options - Additional options
 * @returns Started spinner instance
 */
export declare function createSpinner(text: string, options?: SpinnerOptions): Spinner;
/** Export spinner styles for external use */
export { SPINNER_STYLES };
declare const _default: {
    Spinner: typeof Spinner;
    createSpinner: typeof createSpinner;
    SPINNER_STYLES: Record<SpinnerStyle, SpinnerFrames>;
};
export default _default;
//# sourceMappingURL=spinner.d.ts.map