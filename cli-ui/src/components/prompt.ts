/**
 * Interactive prompt components for user input.
 * Includes text input, password input, confirmation, and number input.
 */

import * as readline from 'readline';
import { write, writeln, hideCursor, showCursor } from '../core/terminal';
import { colors } from '../core/colors';

/** Validation result type */
export type ValidationResult = true | string;

/** Validator function type */
export type Validator<T> = (value: T) => ValidationResult;

/** Text prompt options */
export interface TextPromptOptions {
  readonly message: string;
  readonly defaultValue?: string;
  readonly placeholder?: string;
  readonly validate?: Validator<string>;
  readonly transform?: (value: string) => string;
  readonly prefix?: string;
  readonly suffix?: string;
  readonly timeoutMs?: number;
}

/** Password prompt options */
export interface PasswordPromptOptions {
  readonly message: string;
  readonly mask?: string;
  readonly validate?: Validator<string>;
  readonly prefix?: string;
  readonly timeoutMs?: number;
}

/** Confirm prompt options */
export interface ConfirmPromptOptions {
  readonly message: string;
  readonly defaultValue?: boolean;
  readonly activeText?: string;
  readonly inactiveText?: string;
  readonly prefix?: string;
  readonly timeoutMs?: number;
}

/** Number prompt options */
export interface NumberPromptOptions {
  readonly message: string;
  readonly defaultValue?: number;
  readonly min?: number;
  readonly max?: number;
  readonly step?: number;
  readonly validate?: Validator<number>;
  readonly prefix?: string;
  readonly timeoutMs?: number;
}

/** Choice prompt options */
export interface ChoicePromptOptions<T = string> {
  readonly message: string;
  readonly choices: readonly { readonly label: string; readonly value: T; readonly key?: string }[];
  readonly defaultValue?: T;
  readonly prefix?: string;
  readonly timeoutMs?: number;
}

/**
 * Text input prompt
 * @param options - Prompt configuration
 * @returns Promise resolving to user input string
 */
export async function textPrompt(options: TextPromptOptions): Promise<string | null> {
  const prefix = options.prefix ?? colors.cyan('?');
  const suffix = options.suffix ?? '';
  const defaultValue = options.defaultValue ?? '';
  const timeoutMs = options.timeoutMs ?? 60000;

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    terminal: true,
  });

  // Build prompt string
  let promptStr = `${prefix} ${colors.bold(options.message)}`;
  if (defaultValue.length > 0) {
    promptStr += colors.gray(` (${defaultValue})`);
  }
  if (options.placeholder !== undefined) {
    promptStr += colors.gray(` ${options.placeholder}`);
  }
  promptStr += suffix + ' ';

  return new Promise<string | null>((resolve) => {
    const timeoutId = setTimeout(() => {
      rl.close();
      writeln('');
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
          writeln(colors.red(`  ✖ ${result}`));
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
export async function passwordPrompt(options: PasswordPromptOptions): Promise<string | null> {
  const prefix = options.prefix ?? colors.cyan('?');
  const mask = options.mask ?? '*';
  const timeoutMs = options.timeoutMs ?? 60000;

  const promptStr = `${prefix} ${colors.bold(options.message)} `;
  write(promptStr);

  // Enable raw mode for character-by-character input
  if (!process.stdin.isTTY) {
    // Fall back to readline for non-TTY
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
      terminal: false,
    });

    return new Promise<string | null>((resolve) => {
      const timeoutId = setTimeout(() => {
        rl.close();
        writeln('');
        resolve(null);
      }, timeoutMs);

      rl.question('', (answer) => {
        clearTimeout(timeoutId);
        rl.close();
        resolve(answer);
      });
    });
  }

  return new Promise<string | null>((resolve) => {
    let password = '';
    
    process.stdin.setRawMode(true);
    process.stdin.resume();
    hideCursor();

    const timeoutId = setTimeout(() => {
      process.stdin.setRawMode(false);
      process.stdin.pause();
      showCursor();
      writeln('');
      resolve(null);
    }, timeoutMs);

    const onData = (data: Buffer): void => {
      const char = data.toString();

      if (char === '\r' || char === '\n') {
        // Enter pressed
        clearTimeout(timeoutId);
        process.stdin.setRawMode(false);
        process.stdin.pause();
        process.stdin.removeListener('data', onData);
        showCursor();
        writeln('');

        // Validate
        if (options.validate !== undefined) {
          const result = options.validate(password);
          if (result !== true) {
            writeln(colors.red(`  ✖ ${result}`));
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
        showCursor();
        writeln('');
        resolve(null);
        return;
      }

      if (char === '\x7f' || char === '\b') {
        // Backspace
        if (password.length > 0) {
          password = password.slice(0, -1);
          write('\b \b');
        }
        return;
      }

      // Regular character
      if (char.length === 1 && char.charCodeAt(0) >= 32) {
        password += char;
        write(mask);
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
export async function confirmPrompt(options: ConfirmPromptOptions): Promise<boolean | null> {
  const prefix = options.prefix ?? colors.cyan('?');
  const defaultValue = options.defaultValue ?? false;
  const activeText = options.activeText ?? 'Yes';
  const inactiveText = options.inactiveText ?? 'No';
  const timeoutMs = options.timeoutMs ?? 60000;

  // Build hint text
  const yesHint = defaultValue ? colors.bold(activeText[0]?.toUpperCase() ?? 'Y') : (activeText[0]?.toLowerCase() ?? 'y');
  const noHint = !defaultValue ? colors.bold(inactiveText[0]?.toUpperCase() ?? 'N') : (inactiveText[0]?.toLowerCase() ?? 'n');
  const hint = `(${yesHint}/${noHint})`;

  const promptStr = `${prefix} ${colors.bold(options.message)} ${colors.gray(hint)} `;

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    terminal: true,
  });

  return new Promise<boolean | null>((resolve) => {
    const timeoutId = setTimeout(() => {
      rl.close();
      writeln('');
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
      writeln(colors.red('  ✖ Please enter y or n'));
      confirmPrompt(options).then(resolve).catch(() => resolve(null));
    });
  });
}

/**
 * Number input prompt
 * @param options - Prompt configuration
 * @returns Promise resolving to number
 */
export async function numberPrompt(options: NumberPromptOptions): Promise<number | null> {
  const prefix = options.prefix ?? colors.cyan('?');
  const timeoutMs = options.timeoutMs ?? 60000;

  let promptStr = `${prefix} ${colors.bold(options.message)}`;

  // Add range hint
  const hints: string[] = [];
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
    promptStr += ' ' + colors.gray(`(${hints.join(', ')})`);
  }
  promptStr += ' ';

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    terminal: true,
  });

  return new Promise<number | null>((resolve) => {
    const timeoutId = setTimeout(() => {
      rl.close();
      writeln('');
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
        writeln(colors.red('  ✖ Please enter a valid number'));
        numberPrompt(options).then(resolve).catch(() => resolve(null));
        return;
      }

      // Check min/max
      if (options.min !== undefined && num < options.min) {
        writeln(colors.red(`  ✖ Value must be at least ${options.min}`));
        numberPrompt(options).then(resolve).catch(() => resolve(null));
        return;
      }

      if (options.max !== undefined && num > options.max) {
        writeln(colors.red(`  ✖ Value must be at most ${options.max}`));
        numberPrompt(options).then(resolve).catch(() => resolve(null));
        return;
      }

      // Custom validation
      if (options.validate !== undefined) {
        const result = options.validate(num);
        if (result !== true) {
          writeln(colors.red(`  ✖ ${result}`));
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
export async function choicePrompt<T>(options: ChoicePromptOptions<T>): Promise<T | null> {
  const prefix = options.prefix ?? colors.cyan('?');
  const timeoutMs = options.timeoutMs ?? 60000;

  // Build choices display
  const choiceStrs = options.choices.map((choice, index) => {
    const key = choice.key ?? String(index + 1);
    const isDefault = options.defaultValue !== undefined && choice.value === options.defaultValue;
    const label = isDefault ? colors.underline(choice.label) : choice.label;
    return `${colors.cyan(key)}) ${label}`;
  });

  writeln(`${prefix} ${colors.bold(options.message)}`);
  writeln('  ' + choiceStrs.join('  '));

  const promptStr = colors.gray('  Enter choice: ');

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    terminal: true,
  });

  return new Promise<T | null>((resolve) => {
    const timeoutId = setTimeout(() => {
      rl.close();
      writeln('');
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
      const byLabel = options.choices.find(
        (c) => c.label.toLowerCase().startsWith(normalized.toLowerCase())
      );
      if (byLabel !== undefined) {
        resolve(byLabel.value);
        return;
      }

      // Invalid input
      writeln(colors.red('  ✖ Invalid choice'));
      choicePrompt(options).then(resolve).catch(() => resolve(null));
    });
  });
}

/** Prompt validators */
export const validators = {
  /** Require non-empty input */
  required: (message: string = 'This field is required'): Validator<string> => {
    return (value: string) => (value.length > 0 ? true : message);
  },

  /** Minimum length validator */
  minLength: (min: number, message?: string): Validator<string> => {
    return (value: string) => {
      return value.length >= min ? true : (message ?? `Must be at least ${min} characters`);
    };
  },

  /** Maximum length validator */
  maxLength: (max: number, message?: string): Validator<string> => {
    return (value: string) => {
      return value.length <= max ? true : (message ?? `Must be at most ${max} characters`);
    };
  },

  /** Email validator */
  email: (message: string = 'Invalid email address'): Validator<string> => {
    return (value: string) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(value) ? true : message;
    };
  },

  /** URL validator */
  url: (message: string = 'Invalid URL'): Validator<string> => {
    return (value: string) => {
      try {
        new URL(value);
        return true;
      } catch {
        return message;
      }
    };
  },

  /** Regex pattern validator */
  pattern: (regex: RegExp, message: string = 'Invalid format'): Validator<string> => {
    return (value: string) => (regex.test(value) ? true : message);
  },

  /** Combine multiple validators */
  combine: <T>(...validators: readonly Validator<T>[]): Validator<T> => {
    return (value: T) => {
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

export default {
  textPrompt,
  passwordPrompt,
  confirmPrompt,
  numberPrompt,
  choicePrompt,
  validators,
};
