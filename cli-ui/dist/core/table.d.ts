/**
 * Table rendering component for displaying tabular data.
 * Supports various border styles, column alignment, and colors.
 */
import { BoxChars, BoxStyle, TextAlign } from './box';
/** Table column configuration */
export interface TableColumn {
    readonly header: string;
    readonly align?: TextAlign;
    readonly width?: number;
    readonly minWidth?: number;
    readonly maxWidth?: number;
    readonly formatter?: (value: unknown) => string;
}
/** Table configuration options */
export interface TableOptions {
    readonly style?: BoxStyle | BoxChars;
    readonly headerStyle?: (text: string) => string;
    readonly cellStyle?: (text: string, row: number, col: number) => string;
    readonly padding?: number;
    readonly showHeader?: boolean;
    readonly borderColor?: (text: string) => string;
    readonly compact?: boolean;
}
/** Table cell value type */
export type CellValue = string | number | boolean | null | undefined;
/** Table row type */
export type TableRow = CellValue[] | Record<string, CellValue>;
/**
 * Render a table from data
 * @param columns - Column definitions
 * @param data - Table data (array of rows)
 * @param options - Table options
 * @returns Rendered table string
 */
export declare function table(columns: TableColumn[], data: TableRow[], options?: TableOptions): string;
/**
 * Create a simple table from an array of objects
 * @param data - Array of objects
 * @param options - Table options
 * @returns Rendered table string
 */
export declare function simpleTable(data: Record<string, CellValue>[], options?: TableOptions): string;
/**
 * Create a key-value table (two columns)
 * @param data - Object with key-value pairs
 * @param options - Table options
 * @returns Rendered table string
 */
export declare function keyValueTable(data: Record<string, CellValue>, options?: TableOptions & {
    keyHeader?: string;
    valueHeader?: string;
}): string;
declare const _default: {
    table: typeof table;
    simpleTable: typeof simpleTable;
    keyValueTable: typeof keyValueTable;
};
export default _default;
//# sourceMappingURL=table.d.ts.map