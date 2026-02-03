"use strict";
/**
 * Progress bar component for displaying progress of operations.
 * Supports multiple styles, colors, and customization options.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.PROGRESS_STYLES = exports.MultiProgressBar = exports.ProgressBar = void 0;
exports.createProgressBar = createProgressBar;
const terminal_1 = require("../core/terminal");
/** Progress bar style definitions */
const PROGRESS_STYLES = {
    default: {
        complete: '█',
        incomplete: '░',
        leftBracket: '',
        rightBracket: '',
    },
    block: {
        complete: '█',
        incomplete: '▒',
        head: '▓',
        leftBracket: '│',
        rightBracket: '│',
    },
    shades: {
        complete: '█',
        incomplete: '░',
        head: '▓',
        leftBracket: '',
        rightBracket: '',
    },
    classic: {
        complete: '=',
        incomplete: ' ',
        head: '>',
        leftBracket: '[',
        rightBracket: ']',
    },
    arrows: {
        complete: '▶',
        incomplete: '▷',
        leftBracket: '',
        rightBracket: '',
    },
    circles: {
        complete: '●',
        incomplete: '○',
        leftBracket: '',
        rightBracket: '',
    },
    line: {
        complete: '─',
        incomplete: '─',
        head: '●',
        leftBracket: '',
        rightBracket: '',
    },
    rect: {
        complete: '■',
        incomplete: '□',
        leftBracket: '',
        rightBracket: '',
    },
};
exports.PROGRESS_STYLES = PROGRESS_STYLES;
/**
 * Format time in seconds to human readable string
 * @param seconds - Time in seconds
 * @returns Formatted time string
 */
function formatTime(seconds) {
    if (!isFinite(seconds) || seconds < 0) {
        return '--:--';
    }
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    if (hours > 0) {
        return `${hours}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }
    return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
/**
 * Format rate to human readable string
 * @param rate - Rate in units per second
 * @returns Formatted rate string
 */
function formatRate(rate) {
    if (!isFinite(rate) || rate < 0) {
        return '0/s';
    }
    if (rate >= 1000000) {
        return `${(rate / 1000000).toFixed(1)}M/s`;
    }
    if (rate >= 1000) {
        return `${(rate / 1000).toFixed(1)}K/s`;
    }
    return `${rate.toFixed(0)}/s`;
}
/**
 * Progress bar class for displaying and updating progress
 */
class ProgressBar {
    chars;
    width;
    showPercent;
    showCount;
    showETA;
    showElapsed;
    showRate;
    completeColor;
    incompleteColor;
    bracketColor;
    percentColor;
    format;
    clearOnComplete;
    shouldHideCursor;
    total;
    current = 0;
    startTime = null;
    isComplete = false;
    isStarted = false;
    /**
     * Create a new progress bar
     * @param options - Progress bar configuration
     */
    constructor(options = {}) {
        const style = options.style ?? 'default';
        this.chars = typeof style === 'string' ? PROGRESS_STYLES[style] : style;
        this.width = options.width ?? 40;
        this.total = options.total ?? 100;
        this.showPercent = options.showPercent ?? true;
        this.showCount = options.showCount ?? false;
        this.showETA = options.showETA ?? false;
        this.showElapsed = options.showElapsed ?? false;
        this.showRate = options.showRate ?? false;
        this.completeColor = options.completeColor ?? ((t) => t);
        this.incompleteColor = options.incompleteColor ?? ((t) => t);
        this.bracketColor = options.bracketColor ?? ((t) => t);
        this.percentColor = options.percentColor ?? ((t) => t);
        this.format = options.format ?? null;
        this.clearOnComplete = options.clearOnComplete ?? false;
        this.shouldHideCursor = options.hideCursor ?? true;
    }
    /**
     * Start the progress bar
     * @param total - Optional total to set
     * @returns this for chaining
     */
    start(total) {
        if (this.isStarted) {
            return this;
        }
        if (total !== undefined) {
            this.total = total;
        }
        this.isStarted = true;
        this.startTime = Date.now();
        this.current = 0;
        this.isComplete = false;
        if (this.shouldHideCursor) {
            (0, terminal_1.hideCursor)();
        }
        this.render();
        return this;
    }
    /**
     * Update progress value
     * @param current - New current value (or increment if increment option is true)
     * @param options - Update options
     * @returns this for chaining
     */
    update(current, options = {}) {
        if (!this.isStarted) {
            this.start();
        }
        if (options.increment === true) {
            this.current += current;
        }
        else {
            this.current = current;
        }
        // Clamp to total
        if (this.current > this.total) {
            this.current = this.total;
        }
        if (this.current < 0) {
            this.current = 0;
        }
        this.render();
        // Check for completion
        if (this.current >= this.total && !this.isComplete) {
            this.complete();
        }
        return this;
    }
    /**
     * Increment progress by amount
     * @param amount - Amount to increment (default: 1)
     * @returns this for chaining
     */
    increment(amount = 1) {
        return this.update(amount, { increment: true });
    }
    /**
     * Set total value
     * @param total - New total
     * @returns this for chaining
     */
    setTotal(total) {
        this.total = total;
        if (this.isStarted) {
            this.render();
        }
        return this;
    }
    /**
     * Mark progress as complete
     * @returns this for chaining
     */
    complete() {
        if (this.isComplete) {
            return this;
        }
        this.current = this.total;
        this.isComplete = true;
        this.render();
        if (this.clearOnComplete) {
            (0, terminal_1.clearLine)();
            (0, terminal_1.cursorToColumn)(1);
        }
        else {
            (0, terminal_1.write)('\n');
        }
        if (this.shouldHideCursor) {
            (0, terminal_1.showCursor)();
        }
        return this;
    }
    /**
     * Stop progress bar without completing
     * @returns this for chaining
     */
    stop() {
        if (!this.isStarted) {
            return this;
        }
        (0, terminal_1.clearLine)();
        (0, terminal_1.cursorToColumn)(1);
        if (this.shouldHideCursor) {
            (0, terminal_1.showCursor)();
        }
        this.isStarted = false;
        return this;
    }
    /**
     * Get current progress state
     * @returns Progress state object
     */
    getState() {
        const elapsed = this.startTime !== null ? (Date.now() - this.startTime) / 1000 : 0;
        const percent = this.total > 0 ? (this.current / this.total) * 100 : 0;
        const rate = elapsed > 0 ? this.current / elapsed : 0;
        const remaining = this.total - this.current;
        const eta = rate > 0 ? remaining / rate : Infinity;
        return {
            current: this.current,
            total: this.total,
            percent,
            elapsed,
            eta,
            rate,
        };
    }
    /**
     * Render the progress bar
     */
    render() {
        const state = this.getState();
        let output;
        if (this.format !== null) {
            output = this.formatCustom(state);
        }
        else {
            output = this.formatDefault(state);
        }
        (0, terminal_1.clearLine)();
        (0, terminal_1.cursorToColumn)(1);
        (0, terminal_1.write)(output);
    }
    /**
     * Format progress bar using default format
     */
    formatDefault(state) {
        const parts = [];
        // Build the bar
        const bar = this.buildBar(state);
        parts.push(bar);
        // Add percentage
        if (this.showPercent) {
            const percentStr = `${state.percent.toFixed(0)}%`.padStart(4);
            parts.push(this.percentColor(percentStr));
        }
        // Add count
        if (this.showCount) {
            parts.push(`${state.current}/${state.total}`);
        }
        // Add elapsed
        if (this.showElapsed) {
            parts.push(`[${formatTime(state.elapsed)}]`);
        }
        // Add ETA
        if (this.showETA) {
            parts.push(`ETA: ${formatTime(state.eta)}`);
        }
        // Add rate
        if (this.showRate) {
            parts.push(formatRate(state.rate));
        }
        return parts.join(' ');
    }
    /**
     * Build the bar portion of the progress bar
     */
    buildBar(state) {
        const availableWidth = this.width;
        const completeWidth = Math.floor((state.percent / 100) * availableWidth);
        const incompleteWidth = availableWidth - completeWidth;
        let completeChars;
        let incompleteChars;
        if (this.chars.head !== undefined && completeWidth > 0 && incompleteWidth > 0) {
            // Use head character at the boundary
            completeChars = this.chars.complete.repeat(Math.max(0, completeWidth - 1)) + this.chars.head;
            incompleteChars = this.chars.incomplete.repeat(incompleteWidth);
        }
        else {
            completeChars = this.chars.complete.repeat(completeWidth);
            incompleteChars = this.chars.incomplete.repeat(incompleteWidth);
        }
        const coloredComplete = this.completeColor(completeChars);
        const coloredIncomplete = this.incompleteColor(incompleteChars);
        return (this.bracketColor(this.chars.leftBracket) +
            coloredComplete +
            coloredIncomplete +
            this.bracketColor(this.chars.rightBracket));
    }
    /**
     * Format progress bar using custom format string
     */
    formatCustom(state) {
        if (this.format === null) {
            return '';
        }
        const bar = this.buildBar(state);
        return this.format
            .replace(/:bar/g, bar)
            .replace(/:percent/g, `${state.percent.toFixed(0)}%`)
            .replace(/:current/g, String(state.current))
            .replace(/:total/g, String(state.total))
            .replace(/:elapsed/g, formatTime(state.elapsed))
            .replace(/:eta/g, formatTime(state.eta))
            .replace(/:rate/g, formatRate(state.rate));
    }
}
exports.ProgressBar = ProgressBar;
/**
 * Create a simple progress bar and start it
 * @param options - Progress bar options
 * @returns Started progress bar instance
 */
function createProgressBar(options = {}) {
    const bar = new ProgressBar(options);
    return bar.start();
}
/**
 * Multi-progress bar for displaying multiple progress bars
 */
class MultiProgressBar {
    bars = new Map();
    options;
    lineCount = 0;
    /**
     * Create a multi-progress bar
     * @param options - Default options for all bars
     */
    constructor(options = {}) {
        this.options = options;
    }
    /**
     * Add a new progress bar
     * @param id - Unique identifier for the bar
     * @param label - Optional label for the bar
     * @param total - Total value
     * @returns The created ProgressBar
     */
    add(id, label, total) {
        const bar = new ProgressBar({
            ...this.options,
            total,
            hideCursor: false,
        });
        this.bars.set(id, bar);
        (0, terminal_1.write)(`${label}: `);
        bar.start();
        (0, terminal_1.write)('\n');
        this.lineCount++;
        return bar;
    }
    /**
     * Get a progress bar by ID
     * @param id - Bar identifier
     * @returns ProgressBar or undefined
     */
    get(id) {
        return this.bars.get(id);
    }
    /**
     * Update a progress bar
     * @param id - Bar identifier
     * @param current - New current value
     */
    update(id, current) {
        const bar = this.bars.get(id);
        bar?.update(current);
    }
    /**
     * Complete all progress bars
     */
    complete() {
        for (const bar of this.bars.values()) {
            bar.complete();
        }
        (0, terminal_1.showCursor)();
    }
}
exports.MultiProgressBar = MultiProgressBar;
exports.default = { ProgressBar, createProgressBar, MultiProgressBar, PROGRESS_STYLES };
//# sourceMappingURL=progress.js.map