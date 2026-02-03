/**
 * Table rendering component for displaying tabular data.
 * Supports various border styles, column alignment, and colors.
 */

import { visibleLength, stripAnsi } from './colors';
import { BoxChars, BoxStyle, TextAlign, BOX_STYLES } from './box';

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
 * Get box characters for a style
 */
function getBoxChars(style: BoxStyle | BoxChars | undefined): BoxChars {
  if (style === undefined) {
    return BOX_STYLES.single;
  }
  if (typeof style === 'string') {
    return BOX_STYLES[style];
  }
  return style;
}

/**
 * Convert cell value to string
 */
function cellToString(value: CellValue): string {
  if (value === null || value === undefined) {
    return '';
  }
  return String(value);
}

/**
 * Pad text with alignment
 */
function padCell(text: string, width: number, align: TextAlign = 'left'): string {
  const textWidth = visibleLength(text);
  if (textWidth >= width) {
    return text;
  }

  const padding = width - textWidth;

  switch (align) {
    case 'left':
      return text + ' '.repeat(padding);
    case 'right':
      return ' '.repeat(padding) + text;
    case 'center': {
      const leftPad = Math.floor(padding / 2);
      const rightPad = padding - leftPad;
      return ' '.repeat(leftPad) + text + ' '.repeat(rightPad);
    }
  }
}

/**
 * Calculate column widths based on content
 */
function calculateColumnWidths(
  columns: TableColumn[],
  data: string[][],
  padding: number
): number[] {
  const widths: number[] = [];

  for (let colIndex = 0; colIndex < columns.length; colIndex++) {
    const column = columns[colIndex];
    if (column === undefined) continue;

    // Start with header width
    let maxWidth = visibleLength(column.header);

    // Check all data rows
    for (const row of data) {
      const cell = row[colIndex];
      if (cell !== undefined) {
        const cellWidth = visibleLength(cell);
        if (cellWidth > maxWidth) {
          maxWidth = cellWidth;
        }
      }
    }

    // Apply constraints
    if (column.width !== undefined) {
      maxWidth = column.width;
    } else {
      if (column.minWidth !== undefined && maxWidth < column.minWidth) {
        maxWidth = column.minWidth;
      }
      if (column.maxWidth !== undefined && maxWidth > column.maxWidth) {
        maxWidth = column.maxWidth;
      }
    }

    // Add padding
    widths.push(maxWidth + padding * 2);
  }

  return widths;
}

/**
 * Truncate text to fit width
 */
function truncateText(text: string, maxWidth: number): string {
  const textWidth = visibleLength(text);
  if (textWidth <= maxWidth) {
    return text;
  }

  // Need to truncate with ellipsis
  const ellipsis = '…';
  const targetWidth = maxWidth - 1;

  let truncated = '';
  let currentWidth = 0;
  const stripped = stripAnsi(text);

  for (const char of stripped) {
    if (currentWidth >= targetWidth) {
      break;
    }
    truncated += char;
    currentWidth++;
  }

  return truncated + ellipsis;
}

/**
 * Render a table from data
 * @param columns - Column definitions
 * @param data - Table data (array of rows)
 * @param options - Table options
 * @returns Rendered table string
 */
export function table(
  columns: TableColumn[],
  data: TableRow[],
  options: TableOptions = {}
): string {
  const chars = getBoxChars(options.style);
  const padding = options.padding ?? 1;
  const showHeader = options.showHeader ?? true;
  const borderColor = options.borderColor ?? ((t: string) => t);
  const headerStyle = options.headerStyle ?? ((t: string) => t);
  const cellStyle = options.cellStyle ?? ((t: string) => t);
  const compact = options.compact ?? false;

  // Convert data to string arrays
  const stringData: string[][] = data.map((row) => {
    if (Array.isArray(row)) {
      return columns.map((col, i) => {
        const value = row[i];
        const formatter = col.formatter;
        return formatter !== undefined ? formatter(value) : cellToString(value);
      });
    } else {
      return columns.map((col) => {
        const key = stripAnsi(col.header).toLowerCase().replace(/\s+/g, '_');
        const value = row[key];
        const formatter = col.formatter;
        return formatter !== undefined ? formatter(value) : cellToString(value);
      });
    }
  });

  // Calculate column widths
  const columnWidths = calculateColumnWidths(columns, stringData, padding);

  // Build the table
  const result: string[] = [];
  const paddingStr = ' '.repeat(padding);

  // Helper to build a horizontal line
  const buildLine = (left: string, mid: string, right: string, fill: string): string => {
    const segments = columnWidths.map((w) => fill.repeat(w));
    return borderColor(left + segments.join(mid) + right);
  };

  // Top border
  result.push(buildLine(chars.topLeft, chars.topT, chars.topRight, chars.horizontal));

  // Header row
  if (showHeader) {
    const headerCells = columns.map((col, i) => {
      const width = columnWidths[i];
      if (width === undefined) return '';
      const innerWidth = width - padding * 2;
      const truncatedHeader = truncateText(col.header, innerWidth);
      const paddedHeader = padCell(truncatedHeader, innerWidth, col.align ?? 'left');
      return paddingStr + headerStyle(paddedHeader) + paddingStr;
    });

    result.push(borderColor(chars.vertical) + headerCells.join(borderColor(chars.vertical)) + borderColor(chars.vertical));

    // Header separator
    if (!compact) {
      result.push(buildLine(chars.leftT, chars.cross, chars.rightT, chars.horizontal));
    }
  }

  // Data rows
  stringData.forEach((row, rowIndex) => {
    const cells = row.map((cell, colIndex) => {
      const col = columns[colIndex];
      const width = columnWidths[colIndex];
      if (width === undefined || col === undefined) return '';
      const innerWidth = width - padding * 2;
      const truncatedCell = truncateText(cell, innerWidth);
      const paddedCell = padCell(truncatedCell, innerWidth, col.align ?? 'left');
      return paddingStr + cellStyle(paddedCell, rowIndex, colIndex) + paddingStr;
    });

    result.push(borderColor(chars.vertical) + cells.join(borderColor(chars.vertical)) + borderColor(chars.vertical));

    // Row separator (unless compact or last row)
    if (!compact && rowIndex < stringData.length - 1) {
      result.push(buildLine(chars.leftT, chars.cross, chars.rightT, chars.horizontal));
    }
  });

  // Bottom border
  result.push(buildLine(chars.bottomLeft, chars.bottomT, chars.bottomRight, chars.horizontal));

  return result.join('\n');
}

/**
 * Create a simple table from an array of objects
 * @param data - Array of objects
 * @param options - Table options
 * @returns Rendered table string
 */
export function simpleTable(data: Record<string, CellValue>[], options: TableOptions = {}): string {
  if (data.length === 0) {
    return '';
  }

  // Extract columns from first row
  const firstRow = data[0];
  if (firstRow === undefined) {
    return '';
  }

  const columns: TableColumn[] = Object.keys(firstRow).map((key) => ({
    header: key.charAt(0).toUpperCase() + key.slice(1).replace(/_/g, ' '),
  }));

  // Convert data to rows
  const rows: CellValue[][] = data.map((item) => Object.values(item));

  return table(columns, rows, options);
}

/**
 * Create a key-value table (two columns)
 * @param data - Object with key-value pairs
 * @param options - Table options
 * @returns Rendered table string
 */
export function keyValueTable(
  data: Record<string, CellValue>,
  options: TableOptions & { keyHeader?: string; valueHeader?: string } = {}
): string {
  const keyHeader = options.keyHeader ?? 'Key';
  const valueHeader = options.valueHeader ?? 'Value';

  const columns: TableColumn[] = [
    { header: keyHeader, align: 'left' },
    { header: valueHeader, align: 'left' },
  ];

  const rows: CellValue[][] = Object.entries(data).map(([key, value]) => [key, value]);

  return table(columns, rows, options);
}

export default { table, simpleTable, keyValueTable };
