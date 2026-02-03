/**
 * Interactive menu component for selecting options from a list.
 * Supports single and multi-select modes with keyboard navigation.
 */

import * as readline from 'readline';
import { hideCursor, showCursor, clearLines, writeln } from '../core/terminal';
import { colors } from '../core/colors';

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

/**
 * Calculate scroll offset to keep selected item visible
 */
function calculateScrollOffset(selectedIndex: number, currentOffset: number, pageSize: number, _totalItems: number): number {
  if (selectedIndex < currentOffset) {
    return selectedIndex;
  }
  if (selectedIndex >= currentOffset + pageSize) {
    return selectedIndex - pageSize + 1;
  }
  return currentOffset;
}

/**
 * Display an interactive single-select menu
 * @param options - Menu configuration
 * @returns Promise resolving to selected item value
 */
export async function selectMenu<T>(options: MenuOptions<T>): Promise<T | null> {
  const items = options.items;
  if (items.length === 0) {
    return null;
  }

  const pageSize = options.pageSize ?? 10;
  const loop = options.loop ?? true;
  const defaultIndex = options.defaultIndex ?? 0;
  const timeoutMs = options.timeoutMs ?? 300000; // 5 minute default

  // Find first non-disabled item if default is disabled
  let initialIndex = defaultIndex;
  const defaultItem = items[defaultIndex];
  if (defaultItem?.disabled === true) {
    const firstEnabled = items.findIndex((item) => item.disabled !== true);
    if (firstEnabled !== -1) {
      initialIndex = firstEnabled;
    }
  }

  let state: MenuState = {
    selectedIndex: initialIndex,
    scrollOffset: 0,
    checkedIndices: new Set(),
  };

  // Initial render
  hideCursor();
  let renderedLines = renderMenu(state, { ...options, isMultiSelect: false });
  for (const line of renderedLines) {
    writeln(line);
  }

  return new Promise<T | null>((resolve) => {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
      terminal: true,
    });

    // Enable raw mode for key detection
    if (process.stdin.isTTY) {
      process.stdin.setRawMode(true);
    }

    const cleanup = (): void => {
      if (process.stdin.isTTY) {
        process.stdin.setRawMode(false);
      }
      rl.close();
      showCursor();
    };

    const timeoutId = setTimeout(() => {
      cleanup();
      resolve(null);
    }, timeoutMs);

    const redraw = (): void => {
      clearLines(renderedLines.length);
      renderedLines = renderMenu(state, { ...options, isMultiSelect: false });
      for (const line of renderedLines) {
        writeln(line);
      }
    };

    process.stdin.on('data', (data: Buffer) => {
      const key = data.toString();
      const currentItem = items[state.selectedIndex];

      // Handle key presses
      if (key === '\x03') {
        // Ctrl+C
        clearTimeout(timeoutId);
        cleanup();
        resolve(null);
        return;
      }

      if (key === '\r' || key === '\n') {
        // Enter - select current item
        if (currentItem !== undefined && currentItem.disabled !== true) {
          clearTimeout(timeoutId);
          cleanup();
          resolve(currentItem.value);
          return;
        }
      }

      if (key === '\x1b[A' || key === 'k') {
        // Up arrow or k
        let newIndex = state.selectedIndex - 1;

        if (newIndex < 0) {
          newIndex = loop ? items.length - 1 : 0;
        }

        // Skip disabled items
        let attempts = 0;
        const maxAttempts = items.length;
        while (items[newIndex]?.disabled === true && attempts < maxAttempts) {
          newIndex = newIndex - 1;
          if (newIndex < 0) {
            newIndex = loop ? items.length - 1 : 0;
          }
          attempts++;
        }

        state = {
          ...state,
          selectedIndex: newIndex,
          scrollOffset: calculateScrollOffset(newIndex, state.scrollOffset, pageSize, items.length),
        };
        redraw();
      }

      if (key === '\x1b[B' || key === 'j') {
        // Down arrow or j
        let newIndex = state.selectedIndex + 1;

        if (newIndex >= items.length) {
          newIndex = loop ? 0 : items.length - 1;
        }

        // Skip disabled items
        let attempts = 0;
        const maxAttempts = items.length;
        while (items[newIndex]?.disabled === true && attempts < maxAttempts) {
          newIndex = newIndex + 1;
          if (newIndex >= items.length) {
            newIndex = loop ? 0 : items.length - 1;
          }
          attempts++;
        }

        state = {
          ...state,
          selectedIndex: newIndex,
          scrollOffset: calculateScrollOffset(newIndex, state.scrollOffset, pageSize, items.length),
        };
        redraw();
      }

      if (key === '\x1b') {
        // Escape
        clearTimeout(timeoutId);
        cleanup();
        resolve(null);
      }
    });
  });
}

/**
 * Display an interactive multi-select menu
 * @param options - Multi-select menu configuration
 * @returns Promise resolving to array of selected item values
 */
export async function multiSelectMenu<T>(options: MultiSelectOptions<T>): Promise<T[]> {
  const items = options.items;
  if (items.length === 0) {
    return [];
  }

  const pageSize = options.pageSize ?? 10;
  const loop = options.loop ?? true;
  const defaultIndex = options.defaultIndex ?? 0;
  const minSelect = options.minSelect ?? 0;
  const maxSelect = options.maxSelect ?? items.length;
  const initialSelected = options.initialSelected ?? [];
  const timeoutMs = options.timeoutMs ?? 300000; // 5 minute default

  let state: MenuState = {
    selectedIndex: defaultIndex,
    scrollOffset: 0,
    checkedIndices: new Set(initialSelected),
  };

  const defaultInstructions = `↑/↓ navigate, space toggle, enter confirm${minSelect > 0 ? `, min ${minSelect}` : ''}`;

  // Initial render
  hideCursor();
  let renderedLines = renderMenu(state, {
    ...options,
    isMultiSelect: true,
    instructions: options.instructions ?? defaultInstructions,
  });
  for (const line of renderedLines) {
    writeln(line);
  }

  return new Promise<T[]>((resolve) => {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
      terminal: true,
    });

    if (process.stdin.isTTY) {
      process.stdin.setRawMode(true);
    }

    const cleanup = (): void => {
      if (process.stdin.isTTY) {
        process.stdin.setRawMode(false);
      }
      rl.close();
      showCursor();
    };

    const timeoutId = setTimeout(() => {
      cleanup();
      resolve([]);
    }, timeoutMs);

    const redraw = (): void => {
      clearLines(renderedLines.length);
      renderedLines = renderMenu(state, {
        ...options,
        isMultiSelect: true,
        instructions: options.instructions ?? defaultInstructions,
      });
      for (const line of renderedLines) {
        writeln(line);
      }
    };

    process.stdin.on('data', (data: Buffer) => {
      const key = data.toString();
      const currentItem = items[state.selectedIndex];

      if (key === '\x03') {
        // Ctrl+C
        clearTimeout(timeoutId);
        cleanup();
        resolve([]);
        return;
      }

      if (key === '\r' || key === '\n') {
        // Enter - confirm selection
        if (state.checkedIndices.size >= minSelect) {
          clearTimeout(timeoutId);
          cleanup();
          const selectedValues: T[] = [];
          for (const index of state.checkedIndices) {
            const item = items[index];
            if (item !== undefined) {
              selectedValues.push(item.value);
            }
          }
          resolve(selectedValues);
          return;
        }
      }

      if (key === ' ') {
        // Space - toggle selection
        if (currentItem !== undefined && currentItem.disabled !== true) {
          const newChecked = new Set(state.checkedIndices);
          if (newChecked.has(state.selectedIndex)) {
            newChecked.delete(state.selectedIndex);
          } else if (newChecked.size < maxSelect) {
            newChecked.add(state.selectedIndex);
          }
          state = { ...state, checkedIndices: newChecked };
          redraw();
        }
      }

      if (key === '\x1b[A' || key === 'k') {
        // Up
        let newIndex = state.selectedIndex - 1;
        if (newIndex < 0) {
          newIndex = loop ? items.length - 1 : 0;
        }
        state = {
          ...state,
          selectedIndex: newIndex,
          scrollOffset: calculateScrollOffset(newIndex, state.scrollOffset, pageSize, items.length),
        };
        redraw();
      }

      if (key === '\x1b[B' || key === 'j') {
        // Down
        let newIndex = state.selectedIndex + 1;
        if (newIndex >= items.length) {
          newIndex = loop ? 0 : items.length - 1;
        }
        state = {
          ...state,
          selectedIndex: newIndex,
          scrollOffset: calculateScrollOffset(newIndex, state.scrollOffset, pageSize, items.length),
        };
        redraw();
      }

      if (key === 'a') {
        // Select all
        const newChecked = new Set<number>();
        const maxToSelect = Math.min(maxSelect, items.length);
        for (let i = 0; i < items.length && newChecked.size < maxToSelect; i++) {
          const item = items[i];
          if (item !== undefined && item.disabled !== true) {
            newChecked.add(i);
          }
        }
        state = { ...state, checkedIndices: newChecked };
        redraw();
      }

      if (key === 'n') {
        // Deselect all
        state = { ...state, checkedIndices: new Set() };
        redraw();
      }

      if (key === '\x1b') {
        // Escape
        clearTimeout(timeoutId);
        cleanup();
        resolve([]);
      }
    });
  });
}

export default { selectMenu, multiSelectMenu };
