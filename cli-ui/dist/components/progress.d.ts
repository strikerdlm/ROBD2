/**
 * Progress bar component for displaying progress of operations.
 * Supports multiple styles, colors, and customization options.
 */
/** Progress bar character set */
export interface ProgressChars {
    readonly complete: string;
    readonly incomplete: string;
    readonly head?: string;
    readonly leftBracket: string;
    readonly rightBracket: string;
}
/** Built-in progress bar styles */
export type ProgressStyle = 'default' | 'block' | 'shades' | 'classic' | 'arrows' | 'circles' | 'line' | 'rect';
/** Progress bar style definitions */
declare const PROGRESS_STYLES: Record<ProgressStyle, ProgressChars>;
/** Progress bar configuration options */
export interface ProgressOptions {
    readonly style?: ProgressStyle | ProgressChars;
    readonly width?: number;
    readonly total?: number;
    readonly showPercent?: boolean;
    readonly showCount?: boolean;
    readonly showETA?: boolean;
    readonly showElapsed?: boolean;
    readonly showRate?: boolean;
    readonly completeColor?: (text: string) => string;
    readonly incompleteColor?: (text: string) => string;
    readonly bracketColor?: (text: string) => string;
    readonly percentColor?: (text: string) => string;
    readonly format?: string;
    readonly stream?: NodeJS.WriteStream;
    readonly clearOnComplete?: boolean;
    readonly hideCursor?: boolean;
}
/** Progress state for formatting */
interface ProgressState {
    readonly current: number;
    readonly total: number;
    readonly percent: number;
    readonly elapsed: number;
    readonly eta: number;
    readonly rate: number;
}
/**
 * Progress bar class for displaying and updating progress
 */
export declare class ProgressBar {
    private readonly chars;
    private readonly width;
    private readonly showPercent;
    private readonly showCount;
    private readonly showETA;
    private readonly showElapsed;
    private readonly showRate;
    private readonly completeColor;
    private readonly incompleteColor;
    private readonly bracketColor;
    private readonly percentColor;
    private readonly format;
    private readonly clearOnComplete;
    private readonly shouldHideCursor;
    private total;
    private current;
    private startTime;
    private isComplete;
    private isStarted;
    /**
     * Create a new progress bar
     * @param options - Progress bar configuration
     */
    constructor(options?: ProgressOptions);
    /**
     * Start the progress bar
     * @param total - Optional total to set
     * @returns this for chaining
     */
    start(total?: number): this;
    /**
     * Update progress value
     * @param current - New current value (or increment if increment option is true)
     * @param options - Update options
     * @returns this for chaining
     */
    update(current: number, options?: {
        increment?: boolean;
    }): this;
    /**
     * Increment progress by amount
     * @param amount - Amount to increment (default: 1)
     * @returns this for chaining
     */
    increment(amount?: number): this;
    /**
     * Set total value
     * @param total - New total
     * @returns this for chaining
     */
    setTotal(total: number): this;
    /**
     * Mark progress as complete
     * @returns this for chaining
     */
    complete(): this;
    /**
     * Stop progress bar without completing
     * @returns this for chaining
     */
    stop(): this;
    /**
     * Get current progress state
     * @returns Progress state object
     */
    getState(): ProgressState;
    /**
     * Render the progress bar
     */
    private render;
    /**
     * Format progress bar using default format
     */
    private formatDefault;
    /**
     * Build the bar portion of the progress bar
     */
    private buildBar;
    /**
     * Format progress bar using custom format string
     */
    private formatCustom;
}
/**
 * Create a simple progress bar and start it
 * @param options - Progress bar options
 * @returns Started progress bar instance
 */
export declare function createProgressBar(options?: ProgressOptions): ProgressBar;
/**
 * Multi-progress bar for displaying multiple progress bars
 */
export declare class MultiProgressBar {
    private readonly bars;
    private readonly options;
    private lineCount;
    /**
     * Create a multi-progress bar
     * @param options - Default options for all bars
     */
    constructor(options?: ProgressOptions);
    /**
     * Add a new progress bar
     * @param id - Unique identifier for the bar
     * @param label - Optional label for the bar
     * @param total - Total value
     * @returns The created ProgressBar
     */
    add(id: string, label: string, total: number): ProgressBar;
    /**
     * Get a progress bar by ID
     * @param id - Bar identifier
     * @returns ProgressBar or undefined
     */
    get(id: string): ProgressBar | undefined;
    /**
     * Update a progress bar
     * @param id - Bar identifier
     * @param current - New current value
     */
    update(id: string, current: number): void;
    /**
     * Complete all progress bars
     */
    complete(): void;
}
/** Export progress styles for external use */
export { PROGRESS_STYLES };
declare const _default: {
    ProgressBar: typeof ProgressBar;
    createProgressBar: typeof createProgressBar;
    MultiProgressBar: typeof MultiProgressBar;
    PROGRESS_STYLES: Record<ProgressStyle, ProgressChars>;
};
export default _default;
//# sourceMappingURL=progress.d.ts.map