import { PassThrough } from 'node:stream';
import { clearLines, hideCursor, showCursor, writeln } from '../core/terminal';
import { multiSelectMenu, selectMenu } from './menu';

jest.mock('../core/terminal', () => ({
  getTerminalSize: () => ({ columns: 32, rows: 24 }),
  hideCursor: jest.fn(),
  showCursor: jest.fn(),
  clearLines: jest.fn(),
  writeln: jest.fn(),
}));

const items = [
  { label: 'disabled', value: 0, disabled: true },
  { label: 'one', value: 1 },
  { label: 'disabled', value: 2, disabled: true },
  { label: 'three', value: 3 },
  { label: 'disabled', value: 4, disabled: true },
];

function terminal() {
  return Object.assign(new PassThrough(), {
    isTTY: true,
    isRaw: false,
    setRawMode: jest.fn(),
  });
}

let input: ReturnType<typeof terminal>;
const original = Object.getOwnPropertyDescriptor(process, 'stdin')!;

beforeEach(() => {
  input = terminal();
  Object.defineProperty(process, 'stdin', { configurable: true, value: input });
  jest.clearAllMocks();
});

afterEach(() => {
  Object.defineProperty(process, 'stdin', original);
  input.destroy();
  jest.useRealTimers();
});

test('starts on a visible enabled default, even past the first page', async () => {
  const result = selectMenu({ items, defaultIndex: 3, pageSize: 1 });
  expect(writeln).toHaveBeenCalledWith(expect.stringContaining('three'));
  input.write('\r');
  expect(await result).toBe(3);
});

test('repeated menus skip disabled boundaries and release their input handlers', async () => {
  const keys = ['\x1b[A\r', 'jj\r', 'k\r', '\x1b[F\r'];
  for (const [index, data] of keys.entries()) {
    const result = selectMenu({ items, loop: false, defaultIndex: 999 });
    input.write(data);
    expect(await result).toBe(index % 2 === 0 ? 1 : 3);
    for (const event of ['data', 'keypress', 'end', 'close']) {
      expect(input.listenerCount(event)).toBe(0);
    }
    expect(input.isPaused()).toBe(true);
    expect(input.setRawMode).toHaveBeenLastCalledWith(false);
  }
  expect(showCursor).toHaveBeenCalledTimes(keys.length);
});

test('handles split arrow sequences, wrapping and multiple keys in one chunk', async () => {
  const result = multiSelectMenu({ items, pageSize: 0 });
  input.write('\x1b[');
  input.write('A \x1b[B \r');
  expect(await result).toEqual([3, 1]);
});

test('redraw clears the wrapped rows in a narrow terminal', async () => {
  const result = selectMenu({ items, instructions: 'x'.repeat(33) });
  input.write('j\r');
  expect(await result).toBe(3);
  // Five choices, a spacer, and the two lines of instructions.
  expect(clearLines).toHaveBeenCalledWith(8);
});

test('ignores invalid initial selections and enforces both bounds', async () => {
  const result = multiSelectMenu({
    items, initialSelected: [0, -1, 20, 1, 1, 3], minSelect: 1, maxSelect: 1,
  });
  input.write('j n\r \r');
  expect(await result).toEqual([3]);
  expect(writeln).toHaveBeenCalledWith(expect.stringContaining('at most 1'));
  expect(writeln).toHaveBeenCalledWith(expect.stringContaining('at least 1'));
});

test('does not wait for an impossible choice', async () => {
  expect(await selectMenu({ items: items.filter(i => i.disabled) })).toBeNull();
  expect(await multiSelectMenu({ items, minSelect: 3 })).toEqual([]);
  expect(hideCursor).not.toHaveBeenCalled();
});

test('preserves an already raw, flowing input after cancellation', async () => {
  input.isRaw = true;
  input.resume();
  const result = multiSelectMenu({ items });
  input.write('\x03');
  expect(await result).toEqual([]);
  expect(input.setRawMode).not.toHaveBeenCalled();
  expect(input.readableFlowing).toBe(true);
  expect(showCursor).toHaveBeenCalledTimes(1);
});

test('releases input and cursor on timeout', async () => {
  jest.useFakeTimers();
  const result = selectMenu({ items, timeoutMs: 100 });
  jest.advanceTimersByTime(100);
  expect(await result).toBeNull();
  expect(input.listenerCount('data')).toBe(0);
  expect(showCursor).toHaveBeenCalledTimes(1);
});

test('end of input cancels the menu', async () => {
  const result = selectMenu({ items });
  input.end();
  expect(await result).toBeNull();
  expect(input.listenerCount('data')).toBe(0);
  expect(showCursor).toHaveBeenCalledTimes(1);
});
