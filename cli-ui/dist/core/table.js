"use strict";
/**
 * Table rendering component for displaying tabular data.
 * Supports various border styles, column alignment, and colors.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.table = table;
exports.simpleTable = simpleTable;
exports.keyValueTable = keyValueTable;
const colors_1 = require("./colors");
const box_1 = require("./box");
/**
 * Get box characters for a style
 */
function getBoxChars(style) {
    if (style === undefined) {
        return box_1.BOX_STYLES.single;
    }
    if (typeof style === 'string') {
        return box_1.BOX_STYLES[style];
    }
    return style;
}
/**
 * Convert cell value to string
 */
function cellToString(value) {
    if (value === null || value === undefined) {
        return '';
    }
    return String(value);
}
/**
 * Pad text with alignment
 */
function padCell(text, width, align = 'left') {
    const textWidth = (0, colors_1.visibleLength)(text);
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
function calculateColumnWidths(columns, data, padding) {
    const widths = [];
    for (let colIndex = 0; colIndex < columns.length; colIndex++) {
        const column = columns[colIndex];
        if (column === undefined)
            continue;
        // Start with header width
        let maxWidth = (0, colors_1.visibleLength)(column.header);
        // Check all data rows
        for (const row of data) {
            const cell = row[colIndex];
            if (cell !== undefined) {
                const cellWidth = (0, colors_1.visibleLength)(cell);
                if (cellWidth > maxWidth) {
                    maxWidth = cellWidth;
                }
            }
        }
        // Apply constraints
        if (column.width !== undefined) {
            maxWidth = column.width;
        }
        else {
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
function truncateText(text, maxWidth) {
    const textWidth = (0, colors_1.visibleLength)(text);
    if (textWidth <= maxWidth) {
        return text;
    }
    // Need to truncate with ellipsis
    const ellipsis = '…';
    const targetWidth = maxWidth - 1;
    let truncated = '';
    let currentWidth = 0;
    const stripped = (0, colors_1.stripAnsi)(text);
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
function table(columns, data, options = {}) {
    const chars = getBoxChars(options.style);
    const padding = options.padding ?? 1;
    const showHeader = options.showHeader ?? true;
    const borderColor = options.borderColor ?? ((t) => t);
    const headerStyle = options.headerStyle ?? ((t) => t);
    const cellStyle = options.cellStyle ?? ((t) => t);
    const compact = options.compact ?? false;
    // Convert data to string arrays
    const stringData = data.map((row) => {
        if (Array.isArray(row)) {
            return columns.map((col, i) => {
                const value = row[i];
                const formatter = col.formatter;
                return formatter !== undefined ? formatter(value) : cellToString(value);
            });
        }
        else {
            return columns.map((col) => {
                const key = (0, colors_1.stripAnsi)(col.header).toLowerCase().replace(/\s+/g, '_');
                const value = row[key];
                const formatter = col.formatter;
                return formatter !== undefined ? formatter(value) : cellToString(value);
            });
        }
    });
    // Calculate column widths
    const columnWidths = calculateColumnWidths(columns, stringData, padding);
    // Build the table
    const result = [];
    const paddingStr = ' '.repeat(padding);
    // Helper to build a horizontal line
    const buildLine = (left, mid, right, fill) => {
        const segments = columnWidths.map((w) => fill.repeat(w));
        return borderColor(left + segments.join(mid) + right);
    };
    // Top border
    result.push(buildLine(chars.topLeft, chars.topT, chars.topRight, chars.horizontal));
    // Header row
    if (showHeader) {
        const headerCells = columns.map((col, i) => {
            const width = columnWidths[i];
            if (width === undefined)
                return '';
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
            if (width === undefined || col === undefined)
                return '';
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
function simpleTable(data, options = {}) {
    if (data.length === 0) {
        return '';
    }
    // Extract columns from first row
    const firstRow = data[0];
    if (firstRow === undefined) {
        return '';
    }
    const columns = Object.keys(firstRow).map((key) => ({
        header: key.charAt(0).toUpperCase() + key.slice(1).replace(/_/g, ' '),
    }));
    // Convert data to rows
    const rows = data.map((item) => Object.values(item));
    return table(columns, rows, options);
}
/**
 * Create a key-value table (two columns)
 * @param data - Object with key-value pairs
 * @param options - Table options
 * @returns Rendered table string
 */
function keyValueTable(data, options = {}) {
    const keyHeader = options.keyHeader ?? 'Key';
    const valueHeader = options.valueHeader ?? 'Value';
    const columns = [
        { header: keyHeader, align: 'left' },
        { header: valueHeader, align: 'left' },
    ];
    const rows = Object.entries(data).map(([key, value]) => [key, value]);
    return table(columns, rows, options);
}
exports.default = { table, simpleTable, keyValueTable };
//# sourceMappingURL=table.js.map