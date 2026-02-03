"use strict";
/**
 * Interactive prompt components for user input.
 * Includes text input, password input, confirmation, and number input.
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
exports.validators = void 0;
exports.textPrompt = textPrompt;
exports.passwordPrompt = passwordPrompt;
exports.confirmPrompt = confirmPrompt;
exports.numberPrompt = numberPrompt;
exports.choicePrompt = choicePrompt;
const readline = __importStar(require("readline"));
const terminal_1 = require("../core/terminal");
const colors_1 = require("../core/colors");
/**
 * Text input prompt
 * @param options - Prompt configuration
 * @returns Promise resolving to user input string
 */
async function textPrompt(options) {
    const prefix = options.prefix ?? colors_1.colors.cyan('?');
    const suffix = options.suffix ?? '';
    const defaultValue = options.defaultValue ?? '';
    const timeoutMs = options.timeoutMs ?? 60000;
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
        terminal: true,
    });
    // Build prompt string
    let promptStr = `${prefix} ${colors_1.colors.bold(options.message)}`;
    if (defaultValue.length > 0) {
        promptStr += colors_1.colors.gray(` (${defaultValue})`);
    }
    if (options.placeholder !== undefined) {
        promptStr += colors_1.colors.gray(` ${options.placeholder}`);
    }
    promptStr += suffix + ' ';
    return new Promise((resolve) => {
        const timeoutId = setTimeout(() => {
            rl.close();
            (0, terminal_1.writeln)('');
            resolve(null);
        }, timeoutMs);
        rl.question(promptStr, (answer) => {
            clearTimeout(timeoutId);
            rl.close();
            let value = answer.length > 0 ? answer : defaultValue;
            // Apply transform
            if (options.transform !== undefined) {
                value = options.transform(value);
            }
            // Validate
            if (options.validate !== undefined) {
                const result = options.validate(value);
                if (result !== true) {
                    (0, terminal_1.writeln)(colors_1.colors.red(`  ✖ ${result}`));
                    // Re-prompt
                    textPrompt(options).then(resolve).catch(() => resolve(null));
                    return;
                }
            }
            resolve(value);
        });
    });
}
/**
 * Password/masked input prompt
 * @param options - Prompt configuration
 * @returns Promise resolving to entered password
 */
async function passwordPrompt(options) {
    const prefix = options.prefix ?? colors_1.colors.cyan('?');
    const mask = options.mask ?? '*';
    const timeoutMs = options.timeoutMs ?? 60000;
    const promptStr = `${prefix} ${colors_1.colors.bold(options.message)} `;
    (0, terminal_1.write)(promptStr);
    // Enable raw mode for character-by-character input
    if (!process.stdin.isTTY) {
        // Fall back to readline for non-TTY
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout,
            terminal: false,
        });
        return new Promise((resolve) => {
            const timeoutId = setTimeout(() => {
                rl.close();
                (0, terminal_1.writeln)('');
                resolve(null);
            }, timeoutMs);
            rl.question('', (answer) => {
                clearTimeout(timeoutId);
                rl.close();
                resolve(answer);
            });
        });
    }
    return new Promise((resolve) => {
        let password = '';
        process.stdin.setRawMode(true);
        process.stdin.resume();
        (0, terminal_1.hideCursor)();
        const timeoutId = setTimeout(() => {
            process.stdin.setRawMode(false);
            process.stdin.pause();
            (0, terminal_1.showCursor)();
            (0, terminal_1.writeln)('');
            resolve(null);
        }, timeoutMs);
        const onData = (data) => {
            const char = data.toString();
            if (char === '\r' || char === '\n') {
                // Enter pressed
                clearTimeout(timeoutId);
                process.stdin.setRawMode(false);
                process.stdin.pause();
                process.stdin.removeListener('data', onData);
                (0, terminal_1.showCursor)();
                (0, terminal_1.writeln)('');
                // Validate
                if (options.validate !== undefined) {
                    const result = options.validate(password);
                    if (result !== true) {
                        (0, terminal_1.writeln)(colors_1.colors.red(`  ✖ ${result}`));
                        passwordPrompt(options).then(resolve).catch(() => resolve(null));
                        return;
                    }
                }
                resolve(password);
                return;
            }
            if (char === '\x03') {
                // Ctrl+C
                clearTimeout(timeoutId);
                process.stdin.setRawMode(false);
                process.stdin.pause();
                process.stdin.removeListener('data', onData);
                (0, terminal_1.showCursor)();
                (0, terminal_1.writeln)('');
                resolve(null);
                return;
            }
            if (char === '\x7f' || char === '\b') {
                // Backspace
                if (password.length > 0) {
                    password = password.slice(0, -1);
                    (0, terminal_1.write)('\b \b');
                }
                return;
            }
            // Regular character
            if (char.length === 1 && char.charCodeAt(0) >= 32) {
                password += char;
                (0, terminal_1.write)(mask);
            }
        };
        process.stdin.on('data', onData);
    });
}
/**
 * Yes/No confirmation prompt
 * @param options - Prompt configuration
 * @returns Promise resolving to boolean
 */
async function confirmPrompt(options) {
    const prefix = options.prefix ?? colors_1.colors.cyan('?');
    const defaultValue = options.defaultValue ?? false;
    const activeText = options.activeText ?? 'Yes';
    const inactiveText = options.inactiveText ?? 'No';
    const timeoutMs = options.timeoutMs ?? 60000;
    // Build hint text
    const yesHint = defaultValue ? colors_1.colors.bold(activeText[0]?.toUpperCase() ?? 'Y') : (activeText[0]?.toLowerCase() ?? 'y');
    const noHint = !defaultValue ? colors_1.colors.bold(inactiveText[0]?.toUpperCase() ?? 'N') : (inactiveText[0]?.toLowerCase() ?? 'n');
    const hint = `(${yesHint}/${noHint})`;
    const promptStr = `${prefix} ${colors_1.colors.bold(options.message)} ${colors_1.colors.gray(hint)} `;
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
        terminal: true,
    });
    return new Promise((resolve) => {
        const timeoutId = setTimeout(() => {
            rl.close();
            (0, terminal_1.writeln)('');
            resolve(null);
        }, timeoutMs);
        rl.question(promptStr, (answer) => {
            clearTimeout(timeoutId);
            rl.close();
            const normalized = answer.trim().toLowerCase();
            if (normalized.length === 0) {
                resolve(defaultValue);
                return;
            }
            if (normalized === 'y' || normalized === 'yes' || normalized === 'true' || normalized === '1') {
                resolve(true);
                return;
            }
            if (normalized === 'n' || normalized === 'no' || normalized === 'false' || normalized === '0') {
                resolve(false);
                return;
            }
            // Invalid input - re-prompt
            (0, terminal_1.writeln)(colors_1.colors.red('  ✖ Please enter y or n'));
            confirmPrompt(options).then(resolve).catch(() => resolve(null));
        });
    });
}
/**
 * Number input prompt
 * @param options - Prompt configuration
 * @returns Promise resolving to number
 */
async function numberPrompt(options) {
    const prefix = options.prefix ?? colors_1.colors.cyan('?');
    const timeoutMs = options.timeoutMs ?? 60000;
    let promptStr = `${prefix} ${colors_1.colors.bold(options.message)}`;
    // Add range hint
    const hints = [];
    if (options.min !== undefined) {
        hints.push(`min: ${options.min}`);
    }
    if (options.max !== undefined) {
        hints.push(`max: ${options.max}`);
    }
    if (options.defaultValue !== undefined) {
        hints.push(`default: ${options.defaultValue}`);
    }
    if (hints.length > 0) {
        promptStr += ' ' + colors_1.colors.gray(`(${hints.join(', ')})`);
    }
    promptStr += ' ';
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
        terminal: true,
    });
    return new Promise((resolve) => {
        const timeoutId = setTimeout(() => {
            rl.close();
            (0, terminal_1.writeln)('');
            resolve(null);
        }, timeoutMs);
        rl.question(promptStr, (answer) => {
            clearTimeout(timeoutId);
            rl.close();
            // Use default if empty
            if (answer.trim().length === 0 && options.defaultValue !== undefined) {
                resolve(options.defaultValue);
                return;
            }
            const num = parseFloat(answer);
            if (isNaN(num)) {
                (0, terminal_1.writeln)(colors_1.colors.red('  ✖ Please enter a valid number'));
                numberPrompt(options).then(resolve).catch(() => resolve(null));
                return;
            }
            // Check min/max
            if (options.min !== undefined && num < options.min) {
                (0, terminal_1.writeln)(colors_1.colors.red(`  ✖ Value must be at least ${options.min}`));
                numberPrompt(options).then(resolve).catch(() => resolve(null));
                return;
            }
            if (options.max !== undefined && num > options.max) {
                (0, terminal_1.writeln)(colors_1.colors.red(`  ✖ Value must be at most ${options.max}`));
                numberPrompt(options).then(resolve).catch(() => resolve(null));
                return;
            }
            // Custom validation
            if (options.validate !== undefined) {
                const result = options.validate(num);
                if (result !== true) {
                    (0, terminal_1.writeln)(colors_1.colors.red(`  ✖ ${result}`));
                    numberPrompt(options).then(resolve).catch(() => resolve(null));
                    return;
                }
            }
            resolve(num);
        });
    });
}
/**
 * Choice prompt (inline, not menu-based)
 * @param options - Prompt configuration
 * @returns Promise resolving to selected value
 */
async function choicePrompt(options) {
    const prefix = options.prefix ?? colors_1.colors.cyan('?');
    const timeoutMs = options.timeoutMs ?? 60000;
    // Build choices display
    const choiceStrs = options.choices.map((choice, index) => {
        const key = choice.key ?? String(index + 1);
        const isDefault = options.defaultValue !== undefined && choice.value === options.defaultValue;
        const label = isDefault ? colors_1.colors.underline(choice.label) : choice.label;
        return `${colors_1.colors.cyan(key)}) ${label}`;
    });
    (0, terminal_1.writeln)(`${prefix} ${colors_1.colors.bold(options.message)}`);
    (0, terminal_1.writeln)('  ' + choiceStrs.join('  '));
    const promptStr = colors_1.colors.gray('  Enter choice: ');
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
        terminal: true,
    });
    return new Promise((resolve) => {
        const timeoutId = setTimeout(() => {
            rl.close();
            (0, terminal_1.writeln)('');
            resolve(null);
        }, timeoutMs);
        rl.question(promptStr, (answer) => {
            clearTimeout(timeoutId);
            rl.close();
            const normalized = answer.trim();
            // Check for default
            if (normalized.length === 0 && options.defaultValue !== undefined) {
                resolve(options.defaultValue);
                return;
            }
            // Match by key
            const byKey = options.choices.find((c) => c.key === normalized);
            if (byKey !== undefined) {
                resolve(byKey.value);
                return;
            }
            // Match by index (1-based)
            const index = parseInt(normalized, 10);
            if (!isNaN(index) && index >= 1 && index <= options.choices.length) {
                const choice = options.choices[index - 1];
                if (choice !== undefined) {
                    resolve(choice.value);
                    return;
                }
            }
            // Match by label (partial, case-insensitive)
            const byLabel = options.choices.find((c) => c.label.toLowerCase().startsWith(normalized.toLowerCase()));
            if (byLabel !== undefined) {
                resolve(byLabel.value);
                return;
            }
            // Invalid input
            (0, terminal_1.writeln)(colors_1.colors.red('  ✖ Invalid choice'));
            choicePrompt(options).then(resolve).catch(() => resolve(null));
        });
    });
}
/** Prompt validators */
exports.validators = {
    /** Require non-empty input */
    required: (message = 'This field is required') => {
        return (value) => (value.length > 0 ? true : message);
    },
    /** Minimum length validator */
    minLength: (min, message) => {
        return (value) => {
            return value.length >= min ? true : (message ?? `Must be at least ${min} characters`);
        };
    },
    /** Maximum length validator */
    maxLength: (max, message) => {
        return (value) => {
            return value.length <= max ? true : (message ?? `Must be at most ${max} characters`);
        };
    },
    /** Email validator */
    email: (message = 'Invalid email address') => {
        return (value) => {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(value) ? true : message;
        };
    },
    /** URL validator */
    url: (message = 'Invalid URL') => {
        return (value) => {
            try {
                new URL(value);
                return true;
            }
            catch {
                return message;
            }
        };
    },
    /** Regex pattern validator */
    pattern: (regex, message = 'Invalid format') => {
        return (value) => (regex.test(value) ? true : message);
    },
    /** Combine multiple validators */
    combine: (...validators) => {
        return (value) => {
            for (const validator of validators) {
                const result = validator(value);
                if (result !== true) {
                    return result;
                }
            }
            return true;
        };
    },
};
exports.default = {
    textPrompt,
    passwordPrompt,
    confirmPrompt,
    numberPrompt,
    choicePrompt,
    validators: exports.validators,
};
//# sourceMappingURL=prompt.js.map