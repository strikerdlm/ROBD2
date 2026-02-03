"use strict";
/**
 * Animated spinner component for indicating loading/processing states.
 * Supports multiple spinner styles and customization options.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.SPINNER_STYLES = exports.Spinner = void 0;
exports.createSpinner = createSpinner;
const terminal_1 = require("../core/terminal");
/** Spinner style definitions */
const SPINNER_STYLES = {
    dots: {
        frames: ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'],
        interval: 80,
    },
    dots2: {
        frames: ['⣾', '⣽', '⣻', '⢿', '⡿', '⣟', '⣯', '⣷'],
        interval: 80,
    },
    dots3: {
        frames: ['⠄', '⠆', '⠇', '⠋', '⠙', '⠸', '⠰', '⠠', '⠰', '⠸', '⠙', '⠋', '⠇', '⠆'],
        interval: 80,
    },
    line: {
        frames: ['-', '\\', '|', '/'],
        interval: 130,
    },
    pipe: {
        frames: ['┤', '┘', '┴', '└', '├', '┌', '┬', '┐'],
        interval: 100,
    },
    star: {
        frames: ['✶', '✸', '✹', '✺', '✹', '✷'],
        interval: 70,
    },
    star2: {
        frames: ['+', 'x', '*'],
        interval: 80,
    },
    flip: {
        frames: ['_', '_', '_', '-', '`', '`', "'", '´', '-', '_', '_', '_'],
        interval: 70,
    },
    bounce: {
        frames: ['⠁', '⠂', '⠄', '⠂'],
        interval: 120,
    },
    box: {
        frames: ['▖', '▘', '▝', '▗'],
        interval: 120,
    },
    clock: {
        frames: ['🕛', '🕐', '🕑', '🕒', '🕓', '🕔', '🕕', '🕖', '🕗', '🕘', '🕙', '🕚'],
        interval: 100,
    },
    earth: {
        frames: ['🌍', '🌎', '🌏'],
        interval: 180,
    },
    moon: {
        frames: ['🌑', '🌒', '🌓', '🌔', '🌕', '🌖', '🌗', '🌘'],
        interval: 80,
    },
    runner: {
        frames: ['🚶', '🏃'],
        interval: 140,
    },
    triangle: {
        frames: ['◢', '◣', '◤', '◥'],
        interval: 50,
    },
    arc: {
        frames: ['◜', '◠', '◝', '◞', '◡', '◟'],
        interval: 100,
    },
    circle: {
        frames: ['◐', '◓', '◑', '◒'],
        interval: 120,
    },
    squareCorners: {
        frames: ['◰', '◳', '◲', '◱'],
        interval: 180,
    },
    circleHalves: {
        frames: ['◐', '◓', '◑', '◒'],
        interval: 50,
    },
    arrow: {
        frames: ['←', '↖', '↑', '↗', '→', '↘', '↓', '↙'],
        interval: 100,
    },
};
exports.SPINNER_STYLES = SPINNER_STYLES;
/**
 * Creates and manages an animated spinner
 */
class Spinner {
    frames;
    interval;
    color;
    textColor;
    prefixText;
    text;
    suffixText;
    timerId = null;
    state = null;
    isSpinning = false;
    /**
     * Create a new spinner instance
     * @param options - Spinner configuration
     */
    constructor(options = {}) {
        const style = options.style ?? 'dots';
        const spinnerFrames = typeof style === 'string' ? SPINNER_STYLES[style] : style;
        this.frames = spinnerFrames.frames;
        this.interval = spinnerFrames.interval;
        this.text = options.text ?? '';
        this.color = options.color ?? ((t) => t);
        this.textColor = options.textColor ?? ((t) => t);
        this.prefixText = options.prefixText ?? '';
        this.suffixText = options.suffixText ?? '';
    }
    /**
     * Start the spinner animation
     * @param text - Optional text to display (overrides constructor text)
     * @returns this for chaining
     */
    start(text) {
        if (this.isSpinning) {
            return this;
        }
        if (text !== undefined) {
            this.text = text;
        }
        this.isSpinning = true;
        this.state = {
            frameIndex: 0,
            startTime: Date.now(),
        };
        (0, terminal_1.hideCursor)();
        this.render();
        this.timerId = setInterval(() => {
            this.tick();
        }, this.interval);
        return this;
    }
    /**
     * Stop the spinner and optionally show a final message
     * @param finalText - Optional final text to display
     * @param symbol - Optional symbol to show instead of spinner
     * @returns this for chaining
     */
    stop(finalText, symbol) {
        if (!this.isSpinning || this.timerId === null) {
            return this;
        }
        clearInterval(this.timerId);
        this.timerId = null;
        this.isSpinning = false;
        (0, terminal_1.clearLine)();
        (0, terminal_1.cursorToColumn)(1);
        if (finalText !== undefined || symbol !== undefined) {
            const displaySymbol = symbol ?? '';
            const displayText = finalText ?? this.text;
            (0, terminal_1.write)(`${this.prefixText}${displaySymbol} ${this.textColor(displayText)}${this.suffixText}\n`);
        }
        (0, terminal_1.showCursor)();
        return this;
    }
    /**
     * Stop with success indication
     * @param text - Success message
     * @returns this for chaining
     */
    succeed(text) {
        return this.stop(text ?? this.text, this.color('✔'));
    }
    /**
     * Stop with failure indication
     * @param text - Failure message
     * @returns this for chaining
     */
    fail(text) {
        return this.stop(text ?? this.text, this.color('✖'));
    }
    /**
     * Stop with warning indication
     * @param text - Warning message
     * @returns this for chaining
     */
    warn(text) {
        return this.stop(text ?? this.text, this.color('⚠'));
    }
    /**
     * Stop with info indication
     * @param text - Info message
     * @returns this for chaining
     */
    info(text) {
        return this.stop(text ?? this.text, this.color('ℹ'));
    }
    /**
     * Update the spinner text
     * @param text - New text to display
     * @returns this for chaining
     */
    setText(text) {
        this.text = text;
        if (this.isSpinning) {
            this.render();
        }
        return this;
    }
    /**
     * Update the suffix text
     * @param suffix - New suffix text
     * @returns this for chaining
     */
    setSuffix(suffix) {
        this.suffixText = suffix;
        if (this.isSpinning) {
            this.render();
        }
        return this;
    }
    /**
     * Check if spinner is currently spinning
     * @returns True if spinning
     */
    get spinning() {
        return this.isSpinning;
    }
    /**
     * Get elapsed time since start
     * @returns Elapsed milliseconds or 0 if not started
     */
    get elapsed() {
        if (this.state === null) {
            return 0;
        }
        return Date.now() - this.state.startTime;
    }
    /**
     * Advance to next frame
     */
    tick() {
        if (this.state === null) {
            return;
        }
        const nextIndex = (this.state.frameIndex + 1) % this.frames.length;
        this.state = {
            ...this.state,
            frameIndex: nextIndex,
        };
        this.render();
    }
    /**
     * Render current frame
     */
    render() {
        if (this.state === null) {
            return;
        }
        const frame = this.frames[this.state.frameIndex] ?? this.frames[0] ?? '';
        const coloredFrame = this.color(frame);
        const coloredText = this.textColor(this.text);
        (0, terminal_1.clearLine)();
        (0, terminal_1.cursorToColumn)(1);
        (0, terminal_1.write)(`${this.prefixText}${coloredFrame} ${coloredText}${this.suffixText}`);
    }
}
exports.Spinner = Spinner;
/**
 * Create and start a spinner with given text
 * @param text - Spinner text
 * @param options - Additional options
 * @returns Started spinner instance
 */
function createSpinner(text, options = {}) {
    const spinner = new Spinner({ ...options, text });
    return spinner.start();
}
exports.default = { Spinner, createSpinner, SPINNER_STYLES };
//# sourceMappingURL=spinner.js.map