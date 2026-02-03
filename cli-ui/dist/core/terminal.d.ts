/**
 * Terminal utility functions for cursor control, screen manipulation,
 * and terminal information gathering.
 */
import * as readline from 'readline';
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
export declare function getTerminalSize(): TerminalSize;
/**
 * Check if stdout is a TTY (terminal)
 * @returns True if running in interactive terminal
 */
export declare function isTTY(): boolean;
/**
 * Check if color output is supported
 * @returns True if terminal supports colors
 */
export declare function supportsColor(): boolean;
/**
 * Move cursor to specific position
 * @param x - Column (1-based)
 * @param y - Row (1-based)
 */
export declare function moveCursor(x: number, y: number): void;
/**
 * Move cursor up by n lines
 * @param n - Number of lines (default: 1)
 */
export declare function cursorUp(n?: number): void;
/**
 * Move cursor down by n lines
 * @param n - Number of lines (default: 1)
 */
export declare function cursorDown(n?: number): void;
/**
 * Move cursor forward by n columns
 * @param n - Number of columns (default: 1)
 */
export declare function cursorForward(n?: number): void;
/**
 * Move cursor backward by n columns
 * @param n - Number of columns (default: 1)
 */
export declare function cursorBackward(n?: number): void;
/**
 * Move cursor to beginning of line n lines down
 * @param n - Number of lines (default: 1)
 */
export declare function cursorNextLine(n?: number): void;
/**
 * Move cursor to beginning of line n lines up
 * @param n - Number of lines (default: 1)
 */
export declare function cursorPreviousLine(n?: number): void;
/**
 * Move cursor to specific column
 * @param column - Column number (1-based)
 */
export declare function cursorToColumn(column: number): void;
/**
 * Save current cursor position
 */
export declare function saveCursor(): void;
/**
 * Restore previously saved cursor position
 */
export declare function restoreCursor(): void;
/**
 * Hide cursor
 */
export declare function hideCursor(): void;
/**
 * Show cursor
 */
export declare function showCursor(): void;
/**
 * Clear entire screen
 */
export declare function clearScreen(): void;
/**
 * Clear from cursor to end of screen
 */
export declare function clearScreenDown(): void;
/**
 * Clear from cursor to beginning of screen
 */
export declare function clearScreenUp(): void;
/**
 * Clear entire line
 */
export declare function clearLine(): void;
/**
 * Clear from cursor to end of line
 */
export declare function clearLineRight(): void;
/**
 * Clear from cursor to beginning of line
 */
export declare function clearLineLeft(): void;
/**
 * Clear n lines above cursor
 * @param n - Number of lines to clear
 */
export declare function clearLines(n: number): void;
/**
 * Scroll screen up by n lines
 * @param n - Number of lines (default: 1)
 */
export declare function scrollUp(n?: number): void;
/**
 * Scroll screen down by n lines
 * @param n - Number of lines (default: 1)
 */
export declare function scrollDown(n?: number): void;
/**
 * Enable alternative screen buffer (useful for full-screen apps)
 */
export declare function enableAlternateBuffer(): void;
/**
 * Disable alternative screen buffer (restore original)
 */
export declare function disableAlternateBuffer(): void;
/**
 * Emit terminal bell/beep sound
 */
export declare function beep(): void;
/**
 * Write text to stdout without newline
 * @param text - Text to write
 */
export declare function write(text: string): void;
/**
 * Write text to stdout with newline
 * @param text - Text to write (default: empty string)
 */
export declare function writeln(text?: string): void;
/**
 * Erase n characters from current position
 * @param n - Number of characters to erase
 */
export declare function eraseChars(n: number): void;
/**
 * Create readline interface for user input
 * @returns Configured readline interface
 */
export declare function createReadlineInterface(): readline.Interface;
/**
 * Read a line of input from stdin with a prompt
 * @param prompt - Prompt to display
 * @param timeoutMs - Optional timeout in milliseconds (default: 30000)
 * @returns Promise resolving to user input
 */
export declare function readLine(prompt: string, timeoutMs?: number): Promise<string>;
/**
 * Enable raw mode for stdin (reads individual keystrokes)
 * @returns Cleanup function to restore original mode
 */
export declare function enableRawMode(): () => void;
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
export declare function parseKeyEvent(data: Buffer): KeyEvent;
/** Terminal utilities namespace */
export declare const terminal: {
    getSize: typeof getTerminalSize;
    isTTY: typeof isTTY;
    supportsColor: typeof supportsColor;
    moveCursor: typeof moveCursor;
    cursorUp: typeof cursorUp;
    cursorDown: typeof cursorDown;
    cursorForward: typeof cursorForward;
    cursorBackward: typeof cursorBackward;
    cursorNextLine: typeof cursorNextLine;
    cursorPreviousLine: typeof cursorPreviousLine;
    cursorToColumn: typeof cursorToColumn;
    saveCursor: typeof saveCursor;
    restoreCursor: typeof restoreCursor;
    hideCursor: typeof hideCursor;
    showCursor: typeof showCursor;
    clearScreen: typeof clearScreen;
    clearScreenDown: typeof clearScreenDown;
    clearScreenUp: typeof clearScreenUp;
    clearLine: typeof clearLine;
    clearLineRight: typeof clearLineRight;
    clearLineLeft: typeof clearLineLeft;
    clearLines: typeof clearLines;
    scrollUp: typeof scrollUp;
    scrollDown: typeof scrollDown;
    enableAlternateBuffer: typeof enableAlternateBuffer;
    disableAlternateBuffer: typeof disableAlternateBuffer;
    write: typeof write;
    writeln: typeof writeln;
    eraseChars: typeof eraseChars;
    beep: typeof beep;
    createReadlineInterface: typeof createReadlineInterface;
    readLine: typeof readLine;
    enableRawMode: typeof enableRawMode;
    parseKeyEvent: typeof parseKeyEvent;
};
export default terminal;
//# sourceMappingURL=terminal.d.ts.map