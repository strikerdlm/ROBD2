/**
 * Interactive prompt components for user input.
 * Includes text input, password input, confirmation, and number input.
 */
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
    readonly choices: readonly {
        readonly label: string;
        readonly value: T;
        readonly key?: string;
    }[];
    readonly defaultValue?: T;
    readonly prefix?: string;
    readonly timeoutMs?: number;
}
/**
 * Text input prompt
 * @param options - Prompt configuration
 * @returns Promise resolving to user input string
 */
export declare function textPrompt(options: TextPromptOptions): Promise<string | null>;
/**
 * Password/masked input prompt
 * @param options - Prompt configuration
 * @returns Promise resolving to entered password
 */
export declare function passwordPrompt(options: PasswordPromptOptions): Promise<string | null>;
/**
 * Yes/No confirmation prompt
 * @param options - Prompt configuration
 * @returns Promise resolving to boolean
 */
export declare function confirmPrompt(options: ConfirmPromptOptions): Promise<boolean | null>;
/**
 * Number input prompt
 * @param options - Prompt configuration
 * @returns Promise resolving to number
 */
export declare function numberPrompt(options: NumberPromptOptions): Promise<number | null>;
/**
 * Choice prompt (inline, not menu-based)
 * @param options - Prompt configuration
 * @returns Promise resolving to selected value
 */
export declare function choicePrompt<T>(options: ChoicePromptOptions<T>): Promise<T | null>;
/** Prompt validators */
export declare const validators: {
    /** Require non-empty input */
    required: (message?: string) => Validator<string>;
    /** Minimum length validator */
    minLength: (min: number, message?: string) => Validator<string>;
    /** Maximum length validator */
    maxLength: (max: number, message?: string) => Validator<string>;
    /** Email validator */
    email: (message?: string) => Validator<string>;
    /** URL validator */
    url: (message?: string) => Validator<string>;
    /** Regex pattern validator */
    pattern: (regex: RegExp, message?: string) => Validator<string>;
    /** Combine multiple validators */
    combine: <T>(...validators: readonly Validator<T>[]) => Validator<T>;
};
declare const _default: {
    textPrompt: typeof textPrompt;
    passwordPrompt: typeof passwordPrompt;
    confirmPrompt: typeof confirmPrompt;
    numberPrompt: typeof numberPrompt;
    choicePrompt: typeof choicePrompt;
    validators: {
        /** Require non-empty input */
        required: (message?: string) => Validator<string>;
        /** Minimum length validator */
        minLength: (min: number, message?: string) => Validator<string>;
        /** Maximum length validator */
        maxLength: (max: number, message?: string) => Validator<string>;
        /** Email validator */
        email: (message?: string) => Validator<string>;
        /** URL validator */
        url: (message?: string) => Validator<string>;
        /** Regex pattern validator */
        pattern: (regex: RegExp, message?: string) => Validator<string>;
        /** Combine multiple validators */
        combine: <T>(...validators: readonly Validator<T>[]) => Validator<T>;
    };
};
export default _default;
//# sourceMappingURL=prompt.d.ts.map