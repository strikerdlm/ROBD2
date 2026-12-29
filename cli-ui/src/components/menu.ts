/**
 * Interactive menu component for selecting options from a list.
 * Supports single and multi-select modes with keyboard navigation.
 */

import { emitKeypressEvents, type Key } from 'node:readline';
import { PassThrough } from 'node:stream';
import { hideCursor, showCursor, clearLines, getTerminalSize, writeln } from '../core/terminal';
import { colors, visibleLength } from '../core/colors';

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

/** Menu state */
interface MenuState {
  readonly selectedIndex: number;
  readonly scrollOffset: number;
  readonly checkedIndices: Set<number>;
}

/**
 * Render a single menu item
 */
function renderMenuItem<T>(
  item: MenuItem<T>,
  index: number,
  state: MenuState,
  options: MenuOptions<T> & { isMultiSelect?: boolean; checkmark?: string; uncheckmark?: string }
): string {
  const isSelected = index === state.selectedIndex;
  const isChecked = state.checkedIndices.has(index);

  const pointer = options.pointer ?? '❯';
  const pointerColor = options.pointerColor ?? colors.cyan;
  const highlightColor = options.highlightColor ?? colors.cyan;
  const disabledColor = options.disabledColor ?? colors.gray;
  const hintColor = options.hintColor ?? colors.gray;

  let line = '';

  // Pointer
  if (isSelected) {
    line += pointerColor(pointer) + ' ';
  } else {
    line += ' '.repeat(pointer.length + 1);
  }

  // Checkbox for multi-select
  if (options.isMultiSelect === true) {
    const checkmark = options.checkmark ?? '◉';
    const uncheckmark = options.uncheckmark ?? '○';
    const mark = isChecked ? pointerColor(checkmark) : uncheckmark;
    line += mark + ' ';
  }

  // Label
  if (item.disabled === true) {
    line += disabledColor(item.label + ' (disabled)');
  } else if (isSelected) {
    line += highlightColor(item.label);
  } else {
    line += item.label;
  }

  // Hint
  if (item.hint !== undefined) {
    line += ' ' + hintColor(`(${item.hint})`);
  }

  return line;
}

/**
 * Render the full menu
 */
function renderMenu<T>(
  state: MenuState,
  options: MenuOptions<T> & { isMultiSelect?: boolean; checkmark?: string; uncheckmark?: string }
): string[] {
  const lines: string[] = [];
  const pageSize = options.pageSize ?? 10;
  const items = options.items;

  // Title
  if (options.title !== undefined) {
    lines.push(colors.bold(options.title));
    lines.push('');
  }

  // Message
  if (options.message !== undefined) {
    lines.push(options.message);
    lines.push('');
  }

  // Calculate visible range
  const startIndex = state.scrollOffset;
  const endIndex = Math.min(startIndex + pageSize, items.length);

  // Scroll indicator (top)
  if (startIndex > 0) {
    lines.push(colors.gray('  ↑ more items above'));
  }

  // Menu items
  for (let i = startIndex; i < endIndex; i++) {
    const item = items[i];
    if (item !== undefined) {
      lines.push(renderMenuItem(item, i, state, options));
    }
  }

  // Scroll indicator (bottom)
  if (endIndex < items.length) {
    lines.push(colors.gray('  ↓ more items below'));
  }

  // Description of selected item
  const selectedItem = items[state.selectedIndex];
  if (selectedItem?.description !== undefined) {
    lines.push('');
    const descColor = options.descriptionColor ?? colors.gray;
    lines.push(descColor(selectedItem.description));
  }

  // Instructions
  if (options.instructions !== undefined) {
    lines.push('');
    lines.push(colors.gray(options.instructions));
  }

  return lines;
}

/** One decoder per menu keeps partial escape sequences and listeners local. */
async function readSelection(
  timeoutMs: number,
  onKey: (text: string, key: Key) => boolean
): Promise<boolean> {
  const input = process.stdin;
  if (input.readableEnded || input.destroyed) return false;

  const decoder = new PassThrough();
  emitKeypressEvents(decoder);
  const wasFlowing = input.readableFlowing === true;
  const wasRaw = input.isRaw === true;
  const forward = (data: Buffer): void => { decoder.write(data); };
  let timeout: NodeJS.Timeout | undefined;
  let settled = false;
  let cancel: (() => void) | undefined;

  try {
    if (input.isTTY && !wasRaw) input.setRawMode(true);
    return await new Promise<boolean>((resolve, reject) => {
      cancel = () => {
        settled = true;
        resolve(false);
      };
      decoder.on('keypress', (text: string, key: Key) => {
        if (settled) return;
        if (key.name === 'escape' || (key.ctrl && key.name === 'c')) {
          cancel?.();
          return;
        }
        try {
          if (onKey(text, key)) {
            settled = true;
            resolve(true);
          }
        } catch (error) {
          settled = true;
          reject(error);
        }
      });
      timeout = setTimeout(cancel, timeoutMs);
      input.once('end', cancel);
      input.once('close', cancel);
      input.on('data', forward);
      input.resume();
    });
  } finally {
    clearTimeout(timeout);
    input.off('data', forward);
    if (cancel) {
      input.off('end', cancel);
      input.off('close', cancel);
    }
    decoder.removeAllListeners('keypress');
    decoder.destroy();
    if (!wasFlowing) input.pause();
    if (input.isTTY && !wasRaw) input.setRawMode(false);
  }
}

async function runMenu<T>(options: MultiSelectOptions<T>, multiple: boolean): Promise<T[]> {
  const { items, defaultIndex = 0, loop = true, timeoutMs = 300000 } = options;
  const enabled = items.flatMap((item, i) => item.disabled ? [] : [i]);
  if (!enabled.length) return [];

  const min = options.minSelect ?? 0;
  const max = Math.min(options.maxSelect ?? enabled.length, enabled.length);
  if (multiple && (min > max || max < 0)) return [];

  const requestedSize = options.pageSize ?? 10;
  const pageSize = Number.isInteger(requestedSize) && requestedSize > 0 ? requestedSize : 10;
  const checked = new Set<number>();
  for (const index of options.initialSelected ?? []) {
    if (checked.size >= max) break;
    if (Number.isInteger(index) && items[index] && !items[index].disabled) checked.add(index);
  }
  let position = Math.max(0, enabled.indexOf(defaultIndex));
  let offset = 0;
  let lineCount = 0;
  const instructions = multiple
    ? '↑/↓ move, space toggle, a/n all/none, enter confirm, esc cancel'
    : '↑/↓ move, enter select, esc cancel';

  const redraw = (message?: string): void => {
    const selectedIndex = enabled[position]!;
    offset = Math.max(selectedIndex - pageSize + 1, Math.min(offset, selectedIndex));
    const state = { selectedIndex, scrollOffset: offset, checkedIndices: checked };
    const lines = renderMenu(state, {
      ...options, pageSize, isMultiSelect: multiple,
      instructions: options.instructions ?? instructions,
    });
    if (multiple) {
      const range = min ? ` (min ${min})` : '';
      lines.push(message ?? `${checked.size}/${max} selected${range}`);
    }
    if (lineCount) clearLines(lineCount);
    const columns = Math.max(1, getTerminalSize().columns);
    lineCount = 0;
    for (const line of lines) {
      writeln(line);
      for (const row of line.split('\n')) {
        lineCount += Math.max(1, Math.ceil(visibleLength(row) / columns));
      }
    }
  };

  hideCursor();
  try {
    redraw();
    const confirmed = await readSelection(timeoutMs, (text, key) => {
      if (key.name === 'return' || key.name === 'enter') {
        if (!multiple || checked.size >= min) return true;
        redraw(`Select at least ${min} to continue.`);
        return false;
      }

      const up = key.name === 'up' || text === 'k';
      const down = key.name === 'down' || text === 'j';
      if (up || down || key.name === 'home' || key.name === 'end') {
        let next = position + (up ? -1 : 1);
        if (key.name === 'home') next = 0;
        if (key.name === 'end') next = enabled.length - 1;
        if (loop) next = (next + enabled.length) % enabled.length;
        if (next >= 0 && next < enabled.length && next !== position) {
          position = next;
          redraw();
        }
      } else if (multiple && text === ' ') {
        const index = enabled[position]!;
        if (!checked.delete(index)) {
          if (checked.size >= max) {
            redraw(`Select at most ${max}. Clear an item first.`);
            return false;
          }
          checked.add(index);
        }
        redraw();
      } else if (multiple && (text === 'a' || text === 'n')) {
        checked.clear();
        if (text === 'a') enabled.slice(0, max).forEach(index => checked.add(index));
        redraw();
      }
      return false;
    });
    if (!confirmed) return [];
    const selected = multiple ? [...checked] : [enabled[position]!];
    return selected.map(index => items[index]!.value);
  } finally {
    showCursor();
  }
}

/** Resolve the selected value, or null on cancellation or when no item is enabled. */
export async function selectMenu<T>(options: MenuOptions<T>): Promise<T | null> {
  const values = await runMenu(options, false);
  return values.length ? values[0]! : null;
}

/** Return the checked values in selection order, or an empty list on cancellation. */
export async function multiSelectMenu<T>(options: MultiSelectOptions<T>): Promise<T[]> {
  return runMenu(options, true);
}

export default { selectMenu, multiSelectMenu };
