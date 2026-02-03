/**
 * Interactive menu component for selecting options from a list.
 * Supports single and multi-select modes with keyboard navigation.
 */
/** Menu item definition */
export interface MenuItem<T = unknown> {
    readonly label: string;
    readonly value: T;
    readonly disabled?: boolean;
    readonly description?: string;
    readonly hint?: string;
}
/** Menu configuration options */
export interface MenuOptions<T = unknown> {
    readonly title?: string;
    readonly message?: string;
    readonly items: readonly MenuItem<T>[];
    readonly defaultIndex?: number;
    readonly pageSize?: number;
    readonly loop?: boolean;
    readonly pointer?: string;
    readonly selectedPointer?: string;
    readonly pointerColor?: (text: string) => string;
    readonly highlightColor?: (text: string) => string;
    readonly disabledColor?: (text: string) => string;
    readonly descriptionColor?: (text: string) => string;
    readonly hintColor?: (text: string) => string;
    readonly instructions?: string;
    readonly timeoutMs?: number;
}
/** Multi-select menu options */
export interface MultiSelectOptions<T = unknown> extends MenuOptions<T> {
    readonly minSelect?: number;
    readonly maxSelect?: number;
    readonly initialSelected?: readonly number[];
    readonly checkmark?: string;
    readonly uncheckmark?: string;
}
/**
 * Display an interactive single-select menu
 * @param options - Menu configuration
 * @returns Promise resolving to selected item value
 */
export declare function selectMenu<T>(options: MenuOptions<T>): Promise<T | null>;
/**
 * Display an interactive multi-select menu
 * @param options - Multi-select menu configuration
 * @returns Promise resolving to array of selected item values
 */
export declare function multiSelectMenu<T>(options: MultiSelectOptions<T>): Promise<T[]>;
declare const _default: {
    selectMenu: typeof selectMenu;
    multiSelectMenu: typeof multiSelectMenu;
};
export default _default;
//# sourceMappingURL=menu.d.ts.map