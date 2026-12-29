# CLI-UI Toolkit

A comprehensive TypeScript CLI UI toolkit for building beautiful and interactive terminal applications.

## Features

- **Colors & Styling** - Full ANSI color support including 256 colors and RGB/Hex
- **Box Drawing** - Multiple border styles (single, double, round, bold, classic)
- **Tables** - Flexible table rendering with alignment, formatting, and styling
- **Spinners** - 20+ animated spinner styles for loading indicators
- **Progress Bars** - Customizable progress bars with ETA, elapsed time, and rate
- **Interactive Menus** - Single and multi-select menus with keyboard navigation
- **Prompts** - Text, password, number, confirm, and choice prompts with validation

## Installation

```bash
cd cli-ui
npm install
npm run build
```

## Quick Start

```typescript
import {
  colors,
  box,
  table,
  Spinner,
  ProgressBar,
  selectMenu,
  textPrompt,
} from 'cli-ui-toolkit';

// Colors
console.log(colors.red('Error!'));
console.log(colors.green('Success!'));
console.log(colors.bold(colors.blue('Bold Blue')));

// Box
console.log(box('Hello World', { style: 'round', padding: 1 }));

// Table
const columns = [
  { header: 'Name', align: 'left' as const },
  { header: 'Score', align: 'right' as const },
];
console.log(table(columns, [['Alice', 95], ['Bob', 87]]));

// Spinner
const spinner = new Spinner({ text: 'Loading...' });
spinner.start();
// ... do work
spinner.succeed('Done!');

// Progress Bar
const progress = new ProgressBar({ total: 100 });
progress.start();
progress.update(50);
progress.complete();

// Interactive Menu
const choice = await selectMenu({
  message: 'Choose an option:',
  items: [
    { label: 'Option 1', value: 'opt1' },
    { label: 'Option 2', value: 'opt2' },
  ],
});
```

## Running the Demo

```bash
# Interactive demo (requires TTY)
npm run dev

# Quick non-interactive demo
npm run dev -- --quick
```

## API Reference

### Colors

```typescript
// Foreground colors
colors.red(text)
colors.green(text)
colors.blue(text)
// ... and more

// Background colors
colors.bgRed(text)
colors.bgGreen(text)
// ... and more

// Styles
colors.bold(text)
colors.italic(text)
colors.underline(text)
colors.dim(text)

// 256 colors
fg256(colorCode, text)
bg256(colorCode, text)

// RGB colors
fgRgb(r, g, b, text)
bgRgb(r, g, b, text)

// Hex colors
fgHex('#FF5500', text)
bgHex('#00FF00', text)

// Utilities
stripAnsi(text)      // Remove ANSI codes
visibleLength(text)  // Get visible character count
```

### Box Drawing

```typescript
box(content, {
  style: 'single' | 'double' | 'round' | 'bold' | 'classic' | 'none',
  padding: number | { top, right, bottom, left },
  margin: number | { top, right, bottom, left },
  title: string,
  titleAlign: 'left' | 'center' | 'right',
  borderColor: (text) => string,
  align: 'left' | 'center' | 'right',
})

divider(width, style)
labeledDivider(text, width, style, align)
```

### Tables

```typescript
table(columns, data, {
  style: 'single' | 'double' | 'round' | 'bold' | 'classic',
  headerStyle: (text) => string,
  cellStyle: (text, row, col) => string,
  compact: boolean,
  showHeader: boolean,
})

simpleTable(arrayOfObjects)
keyValueTable(object)
```

### Spinners

```typescript
const spinner = new Spinner({
  style: 'dots' | 'dots2' | 'line' | 'pipe' | 'star' | 'bounce' | /* ... */,
  text: string,
  color: (text) => string,
})

spinner.start(text?)
spinner.stop(finalText?, symbol?)
spinner.succeed(text?)
spinner.fail(text?)
spinner.warn(text?)
spinner.info(text?)
spinner.setText(text)
```

### Progress Bars

```typescript
const progress = new ProgressBar({
  style: 'default' | 'block' | 'shades' | 'classic' | 'arrows' | 'circles',
  total: number,
  width: number,
  showPercent: boolean,
  showCount: boolean,
  showETA: boolean,
  showElapsed: boolean,
  showRate: boolean,
})

progress.start(total?)
progress.update(current)
progress.increment(amount?)
progress.complete()
progress.stop()
```

### Interactive Menus

Use the arrow keys or `j` and `k` to move between enabled entries.
`Home` and `End` jump to the first and last choices. In multi-select menus,
press Space to toggle, `a` to select up to the limit, or `n` to clear.
Enter confirms. Escape, Ctrl+C, timeouts and closed input cancel the menu
and return `null` for single select or an empty list for multi-select.

```typescript
// Single select
const value = await selectMenu({
  title: string,
  message: string,
  items: [{ label, value, disabled?, description?, hint? }],
  pageSize: number,
  loop: boolean,
  pointer: string,
})

// Multi select
const values = await multiSelectMenu({
  // ... same as selectMenu, plus:
  minSelect: number,
  maxSelect: number,
  initialSelected: number[],
})
```

### Prompts

```typescript
// Text input
const text = await textPrompt({
  message: string,
  defaultValue: string,
  validate: (value) => true | errorMessage,
  transform: (value) => transformedValue,
})

// Password input
const password = await passwordPrompt({
  message: string,
  mask: string,
  validate: (value) => true | errorMessage,
})

// Confirmation
const confirmed = await confirmPrompt({
  message: string,
  defaultValue: boolean,
})

// Number input
const num = await numberPrompt({
  message: string,
  min: number,
  max: number,
  defaultValue: number,
})

// Choice prompt
const choice = await choicePrompt({
  message: string,
  choices: [{ label, value, key? }],
})

// Built-in validators
validators.required()
validators.minLength(min)
validators.maxLength(max)
validators.email()
validators.url()
validators.pattern(regex, message)
validators.combine(...validators)
```

## Testing

```bash
npm test
```

## Project Structure

```
cli-ui/
├── src/
│   ├── core/
│   │   ├── colors.ts    # Color and styling utilities
│   │   ├── terminal.ts  # Terminal control functions
│   │   ├── box.ts       # Box drawing components
│   │   └── table.ts     # Table rendering
│   ├── components/
│   │   ├── spinner.ts   # Animated spinners
│   │   ├── progress.ts  # Progress bars
│   │   ├── menu.ts      # Interactive menus
│   │   └── prompt.ts    # Input prompts
│   ├── index.ts         # Main exports
│   └── main.ts          # Demo application
├── package.json
├── tsconfig.json
└── jest.config.js
```

## License

MIT
