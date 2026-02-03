/**
 * Box drawing utilities for creating bordered boxes and panels.
 * Supports multiple border styles and text alignment.
 */

import { visibleLength } from './colors';

/** Box border style characters */
export interface BoxChars {
  readonly topLeft: string;
  readonly topRight: string;
  readonly bottomLeft: string;
  readonly bottomRight: string;
  readonly horizontal: string;
  readonly vertical: string;
  readonly leftT: string;
  readonly rightT: string;
  readonly topT: string;
  readonly bottomT: string;
  readonly cross: string;
}

/** Built-in box styles */
export type BoxStyle = 'single' | 'double' | 'round' | 'bold' | 'doubleSingle' | 'singleDouble' | 'classic' | 'arrow' | 'none';

/** Box styles configuration */
const BOX_STYLES: Record<BoxStyle, BoxChars> = {
  single: {
    topLeft: '┌',
    topRight: '┐',
    bottomLeft: '└',
    bottomRight: '┘',
    horizontal: '─',
    vertical: '│',
    leftT: '├',
    rightT: '┤',
    topT: '┬',
    bottomT: '┴',
    cross: '┼',
  },
  double: {
    topLeft: '╔',
    topRight: '╗',
    bottomLeft: '╚',
    bottomRight: '╝',
    horizontal: '═',
    vertical: '║',
    leftT: '╠',
    rightT: '╣',
    topT: '╦',
    bottomT: '╩',
    cross: '╬',
  },
  round: {
    topLeft: '╭',
    topRight: '╮',
    bottomLeft: '╰',
    bottomRight: '╯',
    horizontal: '─',
    vertical: '│',
    leftT: '├',
    rightT: '┤',
    topT: '┬',
    bottomT: '┴',
    cross: '┼',
  },
  bold: {
    topLeft: '┏',
    topRight: '┓',
    bottomLeft: '┗',
    bottomRight: '┛',
    horizontal: '━',
    vertical: '┃',
    leftT: '┣',
    rightT: '┫',
    topT: '┳',
    bottomT: '┻',
    cross: '╋',
  },
  doubleSingle: {
    topLeft: '╒',
    topRight: '╕',
    bottomLeft: '╘',
    bottomRight: '╛',
    horizontal: '═',
    vertical: '│',
    leftT: '╞',
    rightT: '╡',
    topT: '╤',
    bottomT: '╧',
    cross: '╪',
  },
  singleDouble: {
    topLeft: '╓',
    topRight: '╖',
    bottomLeft: '╙',
    bottomRight: '╜',
    horizontal: '─',
    vertical: '║',
    leftT: '╟',
    rightT: '╢',
    topT: '╥',
    bottomT: '╨',
    cross: '╫',
  },
  classic: {
    topLeft: '+',
    topRight: '+',
    bottomLeft: '+',
    bottomRight: '+',
    horizontal: '-',
    vertical: '|',
    leftT: '+',
    rightT: '+',
    topT: '+',
    bottomT: '+',
    cross: '+',
  },
  arrow: {
    topLeft: '↘',
    topRight: '↙',
    bottomLeft: '↗',
    bottomRight: '↖',
    horizontal: '↔',
    vertical: '↕',
    leftT: '→',
    rightT: '←',
    topT: '↓',
    bottomT: '↑',
    cross: '•',
  },
  none: {
    topLeft: ' ',
    topRight: ' ',
    bottomLeft: ' ',
    bottomRight: ' ',
    horizontal: ' ',
    vertical: ' ',
    leftT: ' ',
    rightT: ' ',
    topT: ' ',
    bottomT: ' ',
    cross: ' ',
  },
};

/** Text alignment options */
export type TextAlign = 'left' | 'center' | 'right';

/** Box configuration options */
export interface BoxOptions {
  readonly style?: BoxStyle | BoxChars;
  readonly padding?: number | { top?: number; right?: number; bottom?: number; left?: number };
  readonly margin?: number | { top?: number; right?: number; bottom?: number; left?: number };
  readonly width?: number;
  readonly align?: TextAlign;
  readonly title?: string;
  readonly titleAlign?: TextAlign;
  readonly borderColor?: (text: string) => string;
  readonly titleColor?: (text: string) => string;
}

/** Resolved padding/margin values */
interface SpacingValues {
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
  readonly left: number;
}

/**
 * Resolve spacing value to all sides
 * @param spacing - Spacing value or object
 * @returns Resolved spacing for all sides
 */
function resolveSpacing(spacing: number | { top?: number; right?: number; bottom?: number; left?: number } | undefined): SpacingValues {
  if (spacing === undefined) {
    return { top: 0, right: 0, bottom: 0, left: 0 };
  }
  if (typeof spacing === 'number') {
    return { top: spacing, right: spacing, bottom: spacing, left: spacing };
  }
  return {
    top: spacing.top ?? 0,
    right: spacing.right ?? 0,
    bottom: spacing.bottom ?? 0,
    left: spacing.left ?? 0,
  };
}

/**
 * Get box characters for a style
 * @param style - Box style name or custom characters
 * @returns Box characters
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
 * Pad text to specified width with alignment
 * @param text - Text to pad
 * @param width - Target width
 * @param align - Text alignment
 * @returns Padded text
 */
export function alignText(text: string, width: number, align: TextAlign = 'left'): string {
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
 * Wrap text to specified width
 * @param text - Text to wrap
 * @param width - Maximum line width
 * @returns Array of wrapped lines
 */
export function wrapText(text: string, width: number): string[] {
  if (width <= 0) {
    return [text];
  }

  const words = text.split(' ');
  const lines: string[] = [];
  let currentLine = '';

  for (const word of words) {
    const wordLength = visibleLength(word);
    const lineLength = visibleLength(currentLine);

    if (lineLength === 0) {
      currentLine = word;
    } else if (lineLength + 1 + wordLength <= width) {
      currentLine += ' ' + word;
    } else {
      lines.push(currentLine);
      currentLine = word;
    }
  }

  if (currentLine.length > 0) {
    lines.push(currentLine);
  }

  return lines.length > 0 ? lines : [''];
}

/**
 * Create a box around text content
 * @param content - Text content (string or array of lines)
 * @param options - Box configuration options
 * @returns Rendered box as string
 */
export function box(content: string | string[], options: BoxOptions = {}): string {
  const chars = getBoxChars(options.style);
  const padding = resolveSpacing(options.padding);
  const margin = resolveSpacing(options.margin);
  const align = options.align ?? 'left';
  const titleAlign = options.titleAlign ?? 'left';
  const borderColor = options.borderColor ?? ((t: string) => t);
  const titleColor = options.titleColor ?? ((t: string) => t);

  // Split content into lines
  const lines = Array.isArray(content) ? content : content.split('\n');

  // Calculate content width
  let maxLineWidth = 0;
  for (const line of lines) {
    const lineWidth = visibleLength(line);
    if (lineWidth > maxLineWidth) {
      maxLineWidth = lineWidth;
    }
  }

  // Calculate box inner width
  const innerWidth = options.width !== undefined
    ? options.width - 2 - padding.left - padding.right
    : maxLineWidth;

  const totalInnerWidth = innerWidth + padding.left + padding.right;

  // Build the box
  const result: string[] = [];

  // Margin top
  const marginTopLines = Math.min(margin.top, 100);
  for (let i = 0; i < marginTopLines; i++) {
    result.push('');
  }

  const marginLeft = ' '.repeat(margin.left);

  // Top border with optional title
  let topBorder = chars.topLeft + chars.horizontal.repeat(totalInnerWidth) + chars.topRight;
  if (options.title !== undefined && options.title.length > 0) {
    const titleText = ` ${options.title} `;
    const titleWidth = visibleLength(titleText);
    if (titleWidth < totalInnerWidth) {
      const availableWidth = totalInnerWidth - titleWidth;
      let leftPad: number;
      let rightPad: number;

      switch (titleAlign) {
        case 'left':
          leftPad = 1;
          rightPad = availableWidth - 1;
          break;
        case 'right':
          leftPad = availableWidth - 1;
          rightPad = 1;
          break;
        case 'center':
        default:
          leftPad = Math.floor(availableWidth / 2);
          rightPad = availableWidth - leftPad;
          break;
      }

      topBorder = chars.topLeft +
        chars.horizontal.repeat(leftPad) +
        titleColor(titleText) +
        chars.horizontal.repeat(rightPad) +
        chars.topRight;
    }
  }
  result.push(marginLeft + borderColor(topBorder));

  // Padding top
  const paddingTopLines = Math.min(padding.top, 100);
  for (let i = 0; i < paddingTopLines; i++) {
    result.push(marginLeft + borderColor(chars.vertical) + ' '.repeat(totalInnerWidth) + borderColor(chars.vertical));
  }

  // Content lines
  for (const line of lines) {
    const paddedLine = ' '.repeat(padding.left) + alignText(line, innerWidth, align) + ' '.repeat(padding.right);
    result.push(marginLeft + borderColor(chars.vertical) + paddedLine + borderColor(chars.vertical));
  }

  // Padding bottom
  const paddingBottomLines = Math.min(padding.bottom, 100);
  for (let i = 0; i < paddingBottomLines; i++) {
    result.push(marginLeft + borderColor(chars.vertical) + ' '.repeat(totalInnerWidth) + borderColor(chars.vertical));
  }

  // Bottom border
  const bottomBorder = chars.bottomLeft + chars.horizontal.repeat(totalInnerWidth) + chars.bottomRight;
  result.push(marginLeft + borderColor(bottomBorder));

  // Margin bottom
  const marginBottomLines = Math.min(margin.bottom, 100);
  for (let i = 0; i < marginBottomLines; i++) {
    result.push('');
  }

  return result.join('\n');
}

/**
 * Create a horizontal divider line
 * @param width - Width of the divider
 * @param style - Box style to use for characters
 * @param char - Override character (uses style's horizontal by default)
 * @returns Divider string
 */
export function divider(width: number, style: BoxStyle = 'single', char?: string): string {
  const chars = BOX_STYLES[style];
  const dividerChar = char ?? chars.horizontal;
  return dividerChar.repeat(width);
}

/**
 * Create a labeled divider with text
 * @param text - Label text
 * @param width - Total width
 * @param style - Box style
 * @param align - Label alignment
 * @returns Labeled divider string
 */
export function labeledDivider(text: string, width: number, style: BoxStyle = 'single', align: TextAlign = 'center'): string {
  const chars = BOX_STYLES[style];
  const labelText = ` ${text} `;
  const labelWidth = visibleLength(labelText);

  if (labelWidth >= width) {
    return labelText;
  }

  const remaining = width - labelWidth;
  let leftPad: number;
  let rightPad: number;

  switch (align) {
    case 'left':
      leftPad = 2;
      rightPad = remaining - 2;
      break;
    case 'right':
      leftPad = remaining - 2;
      rightPad = 2;
      break;
    case 'center':
    default:
      leftPad = Math.floor(remaining / 2);
      rightPad = remaining - leftPad;
      break;
  }

  return chars.horizontal.repeat(leftPad) + labelText + chars.horizontal.repeat(rightPad);
}

/** Export box styles for external use */
export { BOX_STYLES };

export default { box, divider, labeledDivider, alignText, wrapText, BOX_STYLES };
