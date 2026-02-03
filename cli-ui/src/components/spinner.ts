/**
 * Animated spinner component for indicating loading/processing states.
 * Supports multiple spinner styles and customization options.
 */

import { hideCursor, showCursor, clearLine, cursorToColumn, write } from '../core/terminal';

/** Spinner animation frames */
export interface SpinnerFrames {
  readonly frames: readonly string[];
  readonly interval: number;
}

/** Built-in spinner styles */
export type SpinnerStyle =
  | 'dots'
  | 'dots2'
  | 'dots3'
  | 'line'
  | 'pipe'
  | 'star'
  | 'star2'
  | 'flip'
  | 'bounce'
  | 'box'
  | 'clock'
  | 'earth'
  | 'moon'
  | 'runner'
  | 'triangle'
  | 'arc'
  | 'circle'
  | 'squareCorners'
  | 'circleHalves'
  | 'arrow';

/** Spinner style definitions */
const SPINNER_STYLES: Record<SpinnerStyle, SpinnerFrames> = {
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

/** Spinner state */
interface SpinnerState {
  readonly frameIndex: number;
  readonly startTime: number;
}

/**
 * Creates and manages an animated spinner
 */
export class Spinner {
  private readonly frames: readonly string[];
  private readonly interval: number;
  private readonly color: (text: string) => string;
  private readonly textColor: (text: string) => string;
  private readonly prefixText: string;

  private text: string;
  private suffixText: string;
  private timerId: ReturnType<typeof setInterval> | null = null;
  private state: SpinnerState | null = null;
  private isSpinning = false;

  /**
   * Create a new spinner instance
   * @param options - Spinner configuration
   */
  constructor(options: SpinnerOptions = {}) {
    const style = options.style ?? 'dots';
    const spinnerFrames = typeof style === 'string' ? SPINNER_STYLES[style] : style;

    this.frames = spinnerFrames.frames;
    this.interval = spinnerFrames.interval;
    this.text = options.text ?? '';
    this.color = options.color ?? ((t: string) => t);
    this.textColor = options.textColor ?? ((t: string) => t);
    this.prefixText = options.prefixText ?? '';
    this.suffixText = options.suffixText ?? '';
  }

  /**
   * Start the spinner animation
   * @param text - Optional text to display (overrides constructor text)
   * @returns this for chaining
   */
  start(text?: string): this {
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

    hideCursor();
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
  stop(finalText?: string, symbol?: string): this {
    if (!this.isSpinning || this.timerId === null) {
      return this;
    }

    clearInterval(this.timerId);
    this.timerId = null;
    this.isSpinning = false;

    clearLine();
    cursorToColumn(1);

    if (finalText !== undefined || symbol !== undefined) {
      const displaySymbol = symbol ?? '';
      const displayText = finalText ?? this.text;
      write(`${this.prefixText}${displaySymbol} ${this.textColor(displayText)}${this.suffixText}\n`);
    }

    showCursor();
    return this;
  }

  /**
   * Stop with success indication
   * @param text - Success message
   * @returns this for chaining
   */
  succeed(text?: string): this {
    return this.stop(text ?? this.text, this.color('✔'));
  }

  /**
   * Stop with failure indication
   * @param text - Failure message
   * @returns this for chaining
   */
  fail(text?: string): this {
    return this.stop(text ?? this.text, this.color('✖'));
  }

  /**
   * Stop with warning indication
   * @param text - Warning message
   * @returns this for chaining
   */
  warn(text?: string): this {
    return this.stop(text ?? this.text, this.color('⚠'));
  }

  /**
   * Stop with info indication
   * @param text - Info message
   * @returns this for chaining
   */
  info(text?: string): this {
    return this.stop(text ?? this.text, this.color('ℹ'));
  }

  /**
   * Update the spinner text
   * @param text - New text to display
   * @returns this for chaining
   */
  setText(text: string): this {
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
  setSuffix(suffix: string): this {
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
  get spinning(): boolean {
    return this.isSpinning;
  }

  /**
   * Get elapsed time since start
   * @returns Elapsed milliseconds or 0 if not started
   */
  get elapsed(): number {
    if (this.state === null) {
      return 0;
    }
    return Date.now() - this.state.startTime;
  }

  /**
   * Advance to next frame
   */
  private tick(): void {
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
  private render(): void {
    if (this.state === null) {
      return;
    }

    const frame = this.frames[this.state.frameIndex] ?? this.frames[0] ?? '';
    const coloredFrame = this.color(frame);
    const coloredText = this.textColor(this.text);

    clearLine();
    cursorToColumn(1);
    write(`${this.prefixText}${coloredFrame} ${coloredText}${this.suffixText}`);
  }
}

/**
 * Create and start a spinner with given text
 * @param text - Spinner text
 * @param options - Additional options
 * @returns Started spinner instance
 */
export function createSpinner(text: string, options: SpinnerOptions = {}): Spinner {
  const spinner = new Spinner({ ...options, text });
  return spinner.start();
}

/** Export spinner styles for external use */
export { SPINNER_STYLES };

export default { Spinner, createSpinner, SPINNER_STYLES };
