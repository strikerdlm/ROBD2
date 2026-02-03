/**
 * Terminal utility functions for cursor control, screen manipulation,
 * and terminal information gathering.
 */

import * as readline from 'readline';

/** ANSI escape code prefix */
const ESC = '\x1b[';

/** Terminal dimensions */
export interface TerminalSize {
  readonly columns: number;
  readonly rows: number;
}

/** Cursor position */
export interface CursorPosition {
  readonly x: number;
  readonly y: number;
}

/**
 * Get current terminal dimensions
 * @returns Terminal size with columns and rows
 */
export function getTerminalSize(): TerminalSize {
  const columns = process.stdout.columns ?? 80;
  const rows = process.stdout.rows ?? 24;
  return { columns, rows };
}

/**
 * Check if stdout is a TTY (terminal)
 * @returns True if running in interactive terminal
 */
export function isTTY(): boolean {
  return process.stdout.isTTY === true;
}

/**
 * Check if color output is supported
 * @returns True if terminal supports colors
 */
export function supportsColor(): boolean {
  if (!isTTY()) {
    return false;
  }
  if (process.env['FORCE_COLOR'] !== undefined) {
    return process.env['FORCE_COLOR'] !== '0';
  }
  if (process.env['NO_COLOR'] !== undefined) {
    return false;
  }
  if (process.env['TERM'] === 'dumb') {
    return false;
  }
  return true;
}

// ============================================================================
// Cursor Control Functions
// ============================================================================

/**
 * Move cursor to specific position
 * @param x - Column (1-based)
 * @param y - Row (1-based)
 */
export function moveCursor(x: number, y: number): void {
  process.stdout.write(`${ESC}${y};${x}H`);
}

/**
 * Move cursor up by n lines
 * @param n - Number of lines (default: 1)
 */
export function cursorUp(n: number = 1): void {
  if (n > 0) {
    process.stdout.write(`${ESC}${n}A`);
  }
}

/**
 * Move cursor down by n lines
 * @param n - Number of lines (default: 1)
 */
export function cursorDown(n: number = 1): void {
  if (n > 0) {
    process.stdout.write(`${ESC}${n}B`);
  }
}

/**
 * Move cursor forward by n columns
 * @param n - Number of columns (default: 1)
 */
export function cursorForward(n: number = 1): void {
  if (n > 0) {
    process.stdout.write(`${ESC}${n}C`);
  }
}

/**
 * Move cursor backward by n columns
 * @param n - Number of columns (default: 1)
 */
export function cursorBackward(n: number = 1): void {
  if (n > 0) {
    process.stdout.write(`${ESC}${n}D`);
  }
}

/**
 * Move cursor to beginning of line n lines down
 * @param n - Number of lines (default: 1)
 */
export function cursorNextLine(n: number = 1): void {
  if (n > 0) {
    process.stdout.write(`${ESC}${n}E`);
  }
}

/**
 * Move cursor to beginning of line n lines up
 * @param n - Number of lines (default: 1)
 */
export function cursorPreviousLine(n: number = 1): void {
  if (n > 0) {
    process.stdout.write(`${ESC}${n}F`);
  }
}

/**
 * Move cursor to specific column
 * @param column - Column number (1-based)
 */
export function cursorToColumn(column: number): void {
  process.stdout.write(`${ESC}${column}G`);
}

/**
 * Save current cursor position
 */
export function saveCursor(): void {
  process.stdout.write(`${ESC}s`);
}

/**
 * Restore previously saved cursor position
 */
export function restoreCursor(): void {
  process.stdout.write(`${ESC}u`);
}

/**
 * Hide cursor
 */
export function hideCursor(): void {
  process.stdout.write(`${ESC}?25l`);
}

/**
 * Show cursor
 */
export function showCursor(): void {
  process.stdout.write(`${ESC}?25h`);
}

// ============================================================================
// Screen Control Functions
// ============================================================================

/**
 * Clear entire screen
 */
export function clearScreen(): void {
  process.stdout.write(`${ESC}2J`);
  moveCursor(1, 1);
}

/**
 * Clear from cursor to end of screen
 */
export function clearScreenDown(): void {
  process.stdout.write(`${ESC}0J`);
}

/**
 * Clear from cursor to beginning of screen
 */
export function clearScreenUp(): void {
  process.stdout.write(`${ESC}1J`);
}

/**
 * Clear entire line
 */
export function clearLine(): void {
  process.stdout.write(`${ESC}2K`);
}

/**
 * Clear from cursor to end of line
 */
export function clearLineRight(): void {
  process.stdout.write(`${ESC}0K`);
}

/**
 * Clear from cursor to beginning of line
 */
export function clearLineLeft(): void {
  process.stdout.write(`${ESC}1K`);
}

/**
 * Clear n lines above cursor
 * @param n - Number of lines to clear
 */
export function clearLines(n: number): void {
  const maxIterations = Math.min(n, 1000);
  for (let i = 0; i < maxIterations; i++) {
    cursorUp(1);
    clearLine();
  }
}

/**
 * Scroll screen up by n lines
 * @param n - Number of lines (default: 1)
 */
export function scrollUp(n: number = 1): void {
  if (n > 0) {
    process.stdout.write(`${ESC}${n}S`);
  }
}

/**
 * Scroll screen down by n lines
 * @param n - Number of lines (default: 1)
 */
export function scrollDown(n: number = 1): void {
  if (n > 0) {
    process.stdout.write(`${ESC}${n}T`);
  }
}

/**
 * Enable alternative screen buffer (useful for full-screen apps)
 */
export function enableAlternateBuffer(): void {
  process.stdout.write(`${ESC}?1049h`);
}

/**
 * Disable alternative screen buffer (restore original)
 */
export function disableAlternateBuffer(): void {
  process.stdout.write(`${ESC}?1049l`);
}

// ============================================================================
// Beep and Bell
// ============================================================================

/**
 * Emit terminal bell/beep sound
 */
export function beep(): void {
  process.stdout.write('\x07');
}

// ============================================================================
// Writing Functions
// ============================================================================

/**
 * Write text to stdout without newline
 * @param text - Text to write
 */
export function write(text: string): void {
  process.stdout.write(text);
}

/**
 * Write text to stdout with newline
 * @param text - Text to write (default: empty string)
 */
export function writeln(text: string = ''): void {
  process.stdout.write(text + '\n');
}

/**
 * Erase n characters from current position
 * @param n - Number of characters to erase
 */
export function eraseChars(n: number): void {
  if (n > 0) {
    process.stdout.write(`${ESC}${n}X`);
  }
}

// ============================================================================
// Readline Interface
// ============================================================================

/**
 * Create readline interface for user input
 * @returns Configured readline interface
 */
export function createReadlineInterface(): readline.Interface {
  return readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    terminal: isTTY(),
  });
}

/**
 * Read a line of input from stdin with a prompt
 * @param prompt - Prompt to display
 * @param timeoutMs - Optional timeout in milliseconds (default: 30000)
 * @returns Promise resolving to user input
 */
export async function readLine(prompt: string, timeoutMs: number = 30000): Promise<string> {
  const rl = createReadlineInterface();

  return new Promise<string>((resolve, reject) => {
    const timeoutId = setTimeout(() => {
      rl.close();
      reject(new Error(`Input timed out after ${timeoutMs}ms`));
    }, timeoutMs);

    rl.question(prompt, (answer) => {
      clearTimeout(timeoutId);
      rl.close();
      resolve(answer);
    });
  });
}

// ============================================================================
// Raw Mode and Key Events
// ============================================================================

/**
 * Enable raw mode for stdin (reads individual keystrokes)
 * @returns Cleanup function to restore original mode
 */
export function enableRawMode(): () => void {
  if (process.stdin.isTTY) {
    process.stdin.setRawMode(true);
    process.stdin.resume();
    return () => {
      process.stdin.setRawMode(false);
      process.stdin.pause();
    };
  }
  return () => {
    // No-op cleanup for non-TTY
  };
}

/**
 * Key event data
 */
export interface KeyEvent {
  readonly name: string;
  readonly ctrl: boolean;
  readonly shift: boolean;
  readonly meta: boolean;
  readonly sequence: string;
}

/**
 * Parse raw key input into KeyEvent
 * @param data - Raw buffer from stdin
 * @returns Parsed key event
 */
export function parseKeyEvent(data: Buffer): KeyEvent {
  const sequence = data.toString();
  const ctrl = sequence.charCodeAt(0) < 27 && sequence.length === 1;
  const shift = sequence === sequence.toUpperCase() && sequence !== sequence.toLowerCase();

  let name = sequence;

  // Map common sequences to names
  const keyMap: Record<string, string> = {
    '\r': 'return',
    '\n': 'return',
    '\t': 'tab',
    '\x7f': 'backspace',
    '\x1b': 'escape',
    '\x1b[A': 'up',
    '\x1b[B': 'down',
    '\x1b[C': 'right',
    '\x1b[D': 'left',
    '\x1b[H': 'home',
    '\x1b[F': 'end',
    '\x1b[2~': 'insert',
    '\x1b[3~': 'delete',
    '\x1b[5~': 'pageup',
    '\x1b[6~': 'pagedown',
    ' ': 'space',
  };

  name = keyMap[sequence] ?? sequence;

  // Handle ctrl+letter combinations
  if (ctrl && sequence.length === 1) {
    const code = sequence.charCodeAt(0);
    if (code >= 1 && code <= 26) {
      name = String.fromCharCode(code + 96); // a-z
    }
  }

  return {
    name,
    ctrl,
    shift,
    meta: sequence.startsWith('\x1b') && sequence.length > 1,
    sequence,
  };
}

/** Terminal utilities namespace */
export const terminal = {
  // Size and detection
  getSize: getTerminalSize,
  isTTY,
  supportsColor,

  // Cursor
  moveCursor,
  cursorUp,
  cursorDown,
  cursorForward,
  cursorBackward,
  cursorNextLine,
  cursorPreviousLine,
  cursorToColumn,
  saveCursor,
  restoreCursor,
  hideCursor,
  showCursor,

  // Screen
  clearScreen,
  clearScreenDown,
  clearScreenUp,
  clearLine,
  clearLineRight,
  clearLineLeft,
  clearLines,
  scrollUp,
  scrollDown,
  enableAlternateBuffer,
  disableAlternateBuffer,

  // Writing
  write,
  writeln,
  eraseChars,
  beep,

  // Input
  createReadlineInterface,
  readLine,
  enableRawMode,
  parseKeyEvent,
};

export default terminal;
