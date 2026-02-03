/**
 * Progress bar component for displaying progress of operations.
 * Supports multiple styles, colors, and customization options.
 */

import { hideCursor, showCursor, clearLine, cursorToColumn, write } from '../core/terminal';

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
const PROGRESS_STYLES: Record<ProgressStyle, ProgressChars> = {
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
 * Format time in seconds to human readable string
 * @param seconds - Time in seconds
 * @returns Formatted time string
 */
function formatTime(seconds: number): string {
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
function formatRate(rate: number): string {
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
export class ProgressBar {
  private readonly chars: ProgressChars;
  private readonly width: number;
  private readonly showPercent: boolean;
  private readonly showCount: boolean;
  private readonly showETA: boolean;
  private readonly showElapsed: boolean;
  private readonly showRate: boolean;
  private readonly completeColor: (text: string) => string;
  private readonly incompleteColor: (text: string) => string;
  private readonly bracketColor: (text: string) => string;
  private readonly percentColor: (text: string) => string;
  private readonly format: string | null;
  private readonly clearOnComplete: boolean;
  private readonly shouldHideCursor: boolean;

  private total: number;
  private current: number = 0;
  private startTime: number | null = null;
  private isComplete: boolean = false;
  private isStarted: boolean = false;

  /**
   * Create a new progress bar
   * @param options - Progress bar configuration
   */
  constructor(options: ProgressOptions = {}) {
    const style = options.style ?? 'default';
    this.chars = typeof style === 'string' ? PROGRESS_STYLES[style] : style;

    this.width = options.width ?? 40;
    this.total = options.total ?? 100;
    this.showPercent = options.showPercent ?? true;
    this.showCount = options.showCount ?? false;
    this.showETA = options.showETA ?? false;
    this.showElapsed = options.showElapsed ?? false;
    this.showRate = options.showRate ?? false;
    this.completeColor = options.completeColor ?? ((t: string) => t);
    this.incompleteColor = options.incompleteColor ?? ((t: string) => t);
    this.bracketColor = options.bracketColor ?? ((t: string) => t);
    this.percentColor = options.percentColor ?? ((t: string) => t);
    this.format = options.format ?? null;
    this.clearOnComplete = options.clearOnComplete ?? false;
    this.shouldHideCursor = options.hideCursor ?? true;
  }

  /**
   * Start the progress bar
   * @param total - Optional total to set
   * @returns this for chaining
   */
  start(total?: number): this {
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
      hideCursor();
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
  update(current: number, options: { increment?: boolean } = {}): this {
    if (!this.isStarted) {
      this.start();
    }

    if (options.increment === true) {
      this.current += current;
    } else {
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
  increment(amount: number = 1): this {
    return this.update(amount, { increment: true });
  }

  /**
   * Set total value
   * @param total - New total
   * @returns this for chaining
   */
  setTotal(total: number): this {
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
  complete(): this {
    if (this.isComplete) {
      return this;
    }

    this.current = this.total;
    this.isComplete = true;
    this.render();

    if (this.clearOnComplete) {
      clearLine();
      cursorToColumn(1);
    } else {
      write('\n');
    }

    if (this.shouldHideCursor) {
      showCursor();
    }

    return this;
  }

  /**
   * Stop progress bar without completing
   * @returns this for chaining
   */
  stop(): this {
    if (!this.isStarted) {
      return this;
    }

    clearLine();
    cursorToColumn(1);

    if (this.shouldHideCursor) {
      showCursor();
    }

    this.isStarted = false;
    return this;
  }

  /**
   * Get current progress state
   * @returns Progress state object
   */
  getState(): ProgressState {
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
  private render(): void {
    const state = this.getState();
    let output: string;

    if (this.format !== null) {
      output = this.formatCustom(state);
    } else {
      output = this.formatDefault(state);
    }

    clearLine();
    cursorToColumn(1);
    write(output);
  }

  /**
   * Format progress bar using default format
   */
  private formatDefault(state: ProgressState): string {
    const parts: string[] = [];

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
  private buildBar(state: ProgressState): string {
    const availableWidth = this.width;
    const completeWidth = Math.floor((state.percent / 100) * availableWidth);
    const incompleteWidth = availableWidth - completeWidth;

    let completeChars: string;
    let incompleteChars: string;

    if (this.chars.head !== undefined && completeWidth > 0 && incompleteWidth > 0) {
      // Use head character at the boundary
      completeChars = this.chars.complete.repeat(Math.max(0, completeWidth - 1)) + this.chars.head;
      incompleteChars = this.chars.incomplete.repeat(incompleteWidth);
    } else {
      completeChars = this.chars.complete.repeat(completeWidth);
      incompleteChars = this.chars.incomplete.repeat(incompleteWidth);
    }

    const coloredComplete = this.completeColor(completeChars);
    const coloredIncomplete = this.incompleteColor(incompleteChars);

    return (
      this.bracketColor(this.chars.leftBracket) +
      coloredComplete +
      coloredIncomplete +
      this.bracketColor(this.chars.rightBracket)
    );
  }

  /**
   * Format progress bar using custom format string
   */
  private formatCustom(state: ProgressState): string {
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

/**
 * Create a simple progress bar and start it
 * @param options - Progress bar options
 * @returns Started progress bar instance
 */
export function createProgressBar(options: ProgressOptions = {}): ProgressBar {
  const bar = new ProgressBar(options);
  return bar.start();
}

/**
 * Multi-progress bar for displaying multiple progress bars
 */
export class MultiProgressBar {
  private readonly bars: Map<string, ProgressBar> = new Map();
  private readonly options: ProgressOptions;
  private lineCount: number = 0;

  /**
   * Create a multi-progress bar
   * @param options - Default options for all bars
   */
  constructor(options: ProgressOptions = {}) {
    this.options = options;
  }

  /**
   * Add a new progress bar
   * @param id - Unique identifier for the bar
   * @param label - Optional label for the bar
   * @param total - Total value
   * @returns The created ProgressBar
   */
  add(id: string, label: string, total: number): ProgressBar {
    const bar = new ProgressBar({
      ...this.options,
      total,
      hideCursor: false,
    });

    this.bars.set(id, bar);
    write(`${label}: `);
    bar.start();
    write('\n');
    this.lineCount++;

    return bar;
  }

  /**
   * Get a progress bar by ID
   * @param id - Bar identifier
   * @returns ProgressBar or undefined
   */
  get(id: string): ProgressBar | undefined {
    return this.bars.get(id);
  }

  /**
   * Update a progress bar
   * @param id - Bar identifier
   * @param current - New current value
   */
  update(id: string, current: number): void {
    const bar = this.bars.get(id);
    bar?.update(current);
  }

  /**
   * Complete all progress bars
   */
  complete(): void {
    for (const bar of this.bars.values()) {
      bar.complete();
    }
    showCursor();
  }
}

/** Export progress styles for external use */
export { PROGRESS_STYLES };

export default { ProgressBar, createProgressBar, MultiProgressBar, PROGRESS_STYLES };
