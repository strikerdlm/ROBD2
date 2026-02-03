"use strict";
/**
 * Terminal utility functions for cursor control, screen manipulation,
 * and terminal information gathering.
 */
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.terminal = void 0;
exports.getTerminalSize = getTerminalSize;
exports.isTTY = isTTY;
exports.supportsColor = supportsColor;
exports.moveCursor = moveCursor;
exports.cursorUp = cursorUp;
exports.cursorDown = cursorDown;
exports.cursorForward = cursorForward;
exports.cursorBackward = cursorBackward;
exports.cursorNextLine = cursorNextLine;
exports.cursorPreviousLine = cursorPreviousLine;
exports.cursorToColumn = cursorToColumn;
exports.saveCursor = saveCursor;
exports.restoreCursor = restoreCursor;
exports.hideCursor = hideCursor;
exports.showCursor = showCursor;
exports.clearScreen = clearScreen;
exports.clearScreenDown = clearScreenDown;
exports.clearScreenUp = clearScreenUp;
exports.clearLine = clearLine;
exports.clearLineRight = clearLineRight;
exports.clearLineLeft = clearLineLeft;
exports.clearLines = clearLines;
exports.scrollUp = scrollUp;
exports.scrollDown = scrollDown;
exports.enableAlternateBuffer = enableAlternateBuffer;
exports.disableAlternateBuffer = disableAlternateBuffer;
exports.beep = beep;
exports.write = write;
exports.writeln = writeln;
exports.eraseChars = eraseChars;
exports.createReadlineInterface = createReadlineInterface;
exports.readLine = readLine;
exports.enableRawMode = enableRawMode;
exports.parseKeyEvent = parseKeyEvent;
const readline = __importStar(require("readline"));
/** ANSI escape code prefix */
const ESC = '\x1b[';
/**
 * Get current terminal dimensions
 * @returns Terminal size with columns and rows
 */
function getTerminalSize() {
    const columns = process.stdout.columns ?? 80;
    const rows = process.stdout.rows ?? 24;
    return { columns, rows };
}
/**
 * Check if stdout is a TTY (terminal)
 * @returns True if running in interactive terminal
 */
function isTTY() {
    return process.stdout.isTTY === true;
}
/**
 * Check if color output is supported
 * @returns True if terminal supports colors
 */
function supportsColor() {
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
function moveCursor(x, y) {
    process.stdout.write(`${ESC}${y};${x}H`);
}
/**
 * Move cursor up by n lines
 * @param n - Number of lines (default: 1)
 */
function cursorUp(n = 1) {
    if (n > 0) {
        process.stdout.write(`${ESC}${n}A`);
    }
}
/**
 * Move cursor down by n lines
 * @param n - Number of lines (default: 1)
 */
function cursorDown(n = 1) {
    if (n > 0) {
        process.stdout.write(`${ESC}${n}B`);
    }
}
/**
 * Move cursor forward by n columns
 * @param n - Number of columns (default: 1)
 */
function cursorForward(n = 1) {
    if (n > 0) {
        process.stdout.write(`${ESC}${n}C`);
    }
}
/**
 * Move cursor backward by n columns
 * @param n - Number of columns (default: 1)
 */
function cursorBackward(n = 1) {
    if (n > 0) {
        process.stdout.write(`${ESC}${n}D`);
    }
}
/**
 * Move cursor to beginning of line n lines down
 * @param n - Number of lines (default: 1)
 */
function cursorNextLine(n = 1) {
    if (n > 0) {
        process.stdout.write(`${ESC}${n}E`);
    }
}
/**
 * Move cursor to beginning of line n lines up
 * @param n - Number of lines (default: 1)
 */
function cursorPreviousLine(n = 1) {
    if (n > 0) {
        process.stdout.write(`${ESC}${n}F`);
    }
}
/**
 * Move cursor to specific column
 * @param column - Column number (1-based)
 */
function cursorToColumn(column) {
    process.stdout.write(`${ESC}${column}G`);
}
/**
 * Save current cursor position
 */
function saveCursor() {
    process.stdout.write(`${ESC}s`);
}
/**
 * Restore previously saved cursor position
 */
function restoreCursor() {
    process.stdout.write(`${ESC}u`);
}
/**
 * Hide cursor
 */
function hideCursor() {
    process.stdout.write(`${ESC}?25l`);
}
/**
 * Show cursor
 */
function showCursor() {
    process.stdout.write(`${ESC}?25h`);
}
// ============================================================================
// Screen Control Functions
// ============================================================================
/**
 * Clear entire screen
 */
function clearScreen() {
    process.stdout.write(`${ESC}2J`);
    moveCursor(1, 1);
}
/**
 * Clear from cursor to end of screen
 */
function clearScreenDown() {
    process.stdout.write(`${ESC}0J`);
}
/**
 * Clear from cursor to beginning of screen
 */
function clearScreenUp() {
    process.stdout.write(`${ESC}1J`);
}
/**
 * Clear entire line
 */
function clearLine() {
    process.stdout.write(`${ESC}2K`);
}
/**
 * Clear from cursor to end of line
 */
function clearLineRight() {
    process.stdout.write(`${ESC}0K`);
}
/**
 * Clear from cursor to beginning of line
 */
function clearLineLeft() {
    process.stdout.write(`${ESC}1K`);
}
/**
 * Clear n lines above cursor
 * @param n - Number of lines to clear
 */
function clearLines(n) {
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
function scrollUp(n = 1) {
    if (n > 0) {
        process.stdout.write(`${ESC}${n}S`);
    }
}
/**
 * Scroll screen down by n lines
 * @param n - Number of lines (default: 1)
 */
function scrollDown(n = 1) {
    if (n > 0) {
        process.stdout.write(`${ESC}${n}T`);
    }
}
/**
 * Enable alternative screen buffer (useful for full-screen apps)
 */
function enableAlternateBuffer() {
    process.stdout.write(`${ESC}?1049h`);
}
/**
 * Disable alternative screen buffer (restore original)
 */
function disableAlternateBuffer() {
    process.stdout.write(`${ESC}?1049l`);
}
// ============================================================================
// Beep and Bell
// ============================================================================
/**
 * Emit terminal bell/beep sound
 */
function beep() {
    process.stdout.write('\x07');
}
// ============================================================================
// Writing Functions
// ============================================================================
/**
 * Write text to stdout without newline
 * @param text - Text to write
 */
function write(text) {
    process.stdout.write(text);
}
/**
 * Write text to stdout with newline
 * @param text - Text to write (default: empty string)
 */
function writeln(text = '') {
    process.stdout.write(text + '\n');
}
/**
 * Erase n characters from current position
 * @param n - Number of characters to erase
 */
function eraseChars(n) {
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
function createReadlineInterface() {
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
async function readLine(prompt, timeoutMs = 30000) {
    const rl = createReadlineInterface();
    return new Promise((resolve, reject) => {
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
function enableRawMode() {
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
 * Parse raw key input into KeyEvent
 * @param data - Raw buffer from stdin
 * @returns Parsed key event
 */
function parseKeyEvent(data) {
    const sequence = data.toString();
    const ctrl = sequence.charCodeAt(0) < 27 && sequence.length === 1;
    const shift = sequence === sequence.toUpperCase() && sequence !== sequence.toLowerCase();
    let name = sequence;
    // Map common sequences to names
    const keyMap = {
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
exports.terminal = {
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
exports.default = exports.terminal;
//# sourceMappingURL=terminal.js.map