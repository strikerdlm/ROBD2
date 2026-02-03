#!/usr/bin/env node
/**
 * CLI-UI Main Application
 * A comprehensive demo and entry point for the CLI UI toolkit.
 */

import {
  colors,
  box,
  table,
  Spinner,
  ProgressBar,
  selectMenu,
  multiSelectMenu,
  textPrompt,
  passwordPrompt,
  confirmPrompt,
  numberPrompt,
  choicePrompt,
  validators,
  divider,
  labeledDivider,
  keyValueTable,
  getTerminalSize,
  clearScreen,
  writeln,
  write,
} from './index';

/** Demo function type */
type DemoFunction = () => Promise<void>;

/**
 * Display the welcome banner
 */
function displayBanner(): void {
  const banner = `
   ██████╗██╗     ██╗      ██╗   ██╗██╗
  ██╔════╝██║     ██║      ██║   ██║██║
  ██║     ██║     ██║█████╗██║   ██║██║
  ██║     ██║     ██║╚════╝██║   ██║██║
  ╚██████╗███████╗██║      ╚██████╔╝██║
   ╚═════╝╚══════╝╚═╝       ╚═════╝ ╚═╝
  `;

  writeln(colors.cyan(banner));
  writeln(colors.bold('  Welcome to CLI-UI Toolkit v1.0.0'));
  writeln(colors.gray('  A comprehensive TypeScript CLI UI toolkit'));
  writeln('');
}

/**
 * Demo: Colors and Styling
 */
async function demoColors(): Promise<void> {
  writeln(colors.bold('\n🎨 Colors and Styling Demo\n'));

  writeln('Foreground Colors:');
  const fgColors = ['red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white', 'gray'] as const;
  for (const color of fgColors) {
    write(colors[color](`  ${color}  `));
  }
  writeln('\n');

  writeln('Bright Colors:');
  const brightColors = ['brightRed', 'brightGreen', 'brightYellow', 'brightBlue', 'brightMagenta', 'brightCyan'] as const;
  for (const color of brightColors) {
    write(colors[color](`  ${color.replace('bright', '')}  `));
  }
  writeln('\n');

  writeln('Text Styles:');
  writeln(`  ${colors.bold('Bold')}  ${colors.dim('Dim')}  ${colors.italic('Italic')}  ${colors.underline('Underline')}  ${colors.strikethrough('Strikethrough')}  ${colors.inverse('Inverse')}`);
  writeln('');

  writeln('Combined Styles:');
  writeln(`  ${colors.bold(colors.red('Bold Red'))}  ${colors.underline(colors.blue('Underline Blue'))}  ${colors.italic(colors.green('Italic Green'))}`);
  writeln('');

  await pause();
}

/**
 * Demo: Box Drawing
 */
async function demoBoxes(): Promise<void> {
  writeln(colors.bold('\n📦 Box Drawing Demo\n'));

  // Simple box
  writeln(box('Simple box with default style', { padding: 1 }));
  writeln('');

  // Different styles
  const styles = ['single', 'double', 'round', 'bold', 'classic'] as const;
  for (const style of styles) {
    writeln(box(`${style} style`, { style, padding: { left: 2, right: 2, top: 0, bottom: 0 } }));
  }
  writeln('');

  // Box with title
  writeln(box(['Welcome to CLI-UI', '', 'A powerful toolkit for', 'building terminal UIs'], {
    style: 'double',
    title: ' Information ',
    titleAlign: 'center',
    padding: 1,
    borderColor: colors.cyan,
    titleColor: colors.yellow,
  }));

  await pause();
}

/**
 * Demo: Tables
 */
async function demoTables(): Promise<void> {
  writeln(colors.bold('\n📊 Table Demo\n'));

  // Simple table
  const columns = [
    { header: 'ID', align: 'right' as const, width: 6 },
    { header: 'Name', align: 'left' as const },
    { header: 'Status', align: 'center' as const },
    { header: 'Score', align: 'right' as const },
  ];

  const data = [
    [1, 'Alice', '✓ Active', 95],
    [2, 'Bob', '✓ Active', 87],
    [3, 'Charlie', '⏸ Paused', 72],
    [4, 'Diana', '✓ Active', 91],
    [5, 'Eve', '✗ Inactive', 68],
  ];

  writeln(table(columns, data, {
    style: 'round',
    headerStyle: colors.bold,
    borderColor: colors.gray,
    compact: false,
  }));
  writeln('');

  // Key-value table
  writeln(colors.gray('System Information:'));
  writeln(keyValueTable({
    'Node Version': process.version,
    'Platform': process.platform,
    'Architecture': process.arch,
    'Terminal': `${getTerminalSize().columns}x${getTerminalSize().rows}`,
    'PID': process.pid,
  }, {
    style: 'single',
    compact: true,
    keyHeader: 'Property',
    valueHeader: 'Value',
  }));

  await pause();
}

/**
 * Demo: Dividers
 */
async function demoDividers(): Promise<void> {
  writeln(colors.bold('\n➖ Dividers Demo\n'));

  const termWidth = Math.min(getTerminalSize().columns, 60);

  writeln(divider(termWidth, 'single'));
  writeln(divider(termWidth, 'double'));
  writeln(divider(termWidth, 'bold'));
  writeln('');

  writeln(labeledDivider('Section 1', termWidth, 'single', 'left'));
  writeln(labeledDivider('Centered', termWidth, 'double', 'center'));
  writeln(labeledDivider('Section End', termWidth, 'single', 'right'));

  await pause();
}

/**
 * Demo: Spinners
 */
async function demoSpinners(): Promise<void> {
  writeln(colors.bold('\n⏳ Spinners Demo\n'));
  writeln(colors.gray('Showing different spinner styles (2 seconds each):\n'));

  const spinnerStyles = ['dots', 'dots2', 'line', 'pipe', 'star', 'bounce', 'arc', 'arrow'] as const;

  for (const style of spinnerStyles) {
    const spinner = new Spinner({
      style,
      text: `${style} spinner`,
      color: colors.cyan,
    });

    spinner.start();
    await sleep(2000);
    spinner.succeed(`${style} complete!`);
  }

  writeln('');
  await pause();
}

/**
 * Demo: Progress Bars
 */
async function demoProgressBars(): Promise<void> {
  writeln(colors.bold('\n📈 Progress Bars Demo\n'));

  // Default progress bar
  writeln(colors.gray('Default style:'));
  const bar1 = new ProgressBar({
    total: 100,
    width: 40,
    showPercent: true,
    completeColor: colors.green,
  });
  bar1.start();

  const maxIterations = 100;
  for (let i = 0; i <= maxIterations; i++) {
    bar1.update(i);
    await sleep(30);
  }

  writeln('');

  // Classic style with ETA
  writeln(colors.gray('Classic style with ETA:'));
  const bar2 = new ProgressBar({
    style: 'classic',
    total: 50,
    width: 30,
    showPercent: true,
    showETA: true,
    showElapsed: true,
    completeColor: colors.blue,
  });
  bar2.start();

  const bar2Iterations = 50;
  for (let i = 0; i <= bar2Iterations; i++) {
    bar2.update(i);
    await sleep(50);
  }

  writeln('');

  // Block style
  writeln(colors.gray('Block style:'));
  const bar3 = new ProgressBar({
    style: 'block',
    total: 100,
    width: 40,
    showPercent: true,
    showCount: true,
    completeColor: colors.magenta,
    bracketColor: colors.gray,
  });
  bar3.start();

  const bar3Iterations = 100;
  for (let i = 0; i <= bar3Iterations; i++) {
    bar3.update(i);
    await sleep(20);
  }

  await pause();
}

/**
 * Demo: Interactive Menu
 */
async function demoMenus(): Promise<void> {
  writeln(colors.bold('\n📋 Interactive Menu Demo\n'));

  // Single select menu
  const menuItems = [
    { label: 'View Profile', value: 'profile', description: 'View your user profile' },
    { label: 'Settings', value: 'settings', description: 'Configure application settings' },
    { label: 'Notifications', value: 'notifications', hint: '3 new', description: 'View your notifications' },
    { label: 'Help', value: 'help', description: 'Get help and documentation' },
    { label: 'Admin Panel', value: 'admin', disabled: true, description: 'Requires admin privileges' },
    { label: 'Logout', value: 'logout', description: 'Sign out of your account' },
  ];

  writeln(colors.gray('Use ↑/↓ to navigate, Enter to select, Esc to cancel:\n'));

  const selected = await selectMenu({
    title: 'Main Menu',
    message: 'What would you like to do?',
    items: menuItems,
    pointer: '❯',
    instructions: '↑/↓ navigate, enter select, esc cancel',
    timeoutMs: 30000,
  });

  if (selected !== null) {
    writeln(colors.green(`\n✓ Selected: ${selected}`));
  } else {
    writeln(colors.yellow('\n⚠ No selection made'));
  }

  await pause();

  // Multi-select menu
  writeln(colors.bold('\nMulti-Select Menu:\n'));

  const features = [
    { label: 'Dark Mode', value: 'dark_mode' },
    { label: 'Notifications', value: 'notifications' },
    { label: 'Auto-save', value: 'auto_save' },
    { label: 'Spell Check', value: 'spell_check' },
    { label: 'Analytics', value: 'analytics', disabled: true },
    { label: 'Beta Features', value: 'beta' },
  ];

  const selectedFeatures = await multiSelectMenu({
    title: 'Feature Selection',
    message: 'Select features to enable:',
    items: features,
    initialSelected: [0, 2],
    minSelect: 1,
    timeoutMs: 30000,
  });

  if (selectedFeatures.length > 0) {
    writeln(colors.green(`\n✓ Selected features: ${selectedFeatures.join(', ')}`));
  } else {
    writeln(colors.yellow('\n⚠ No features selected'));
  }

  await pause();
}

/**
 * Demo: Prompts
 */
async function demoPrompts(): Promise<void> {
  writeln(colors.bold('\n✏️ Prompts Demo\n'));

  // Text prompt
  const name = await textPrompt({
    message: 'What is your name?',
    defaultValue: 'User',
    validate: validators.combine(
      validators.required(),
      validators.minLength(2, 'Name must be at least 2 characters')
    ),
    timeoutMs: 30000,
  });

  if (name !== null) {
    writeln(colors.green(`Hello, ${name}!`));
  }
  writeln('');

  // Number prompt
  const age = await numberPrompt({
    message: 'What is your age?',
    min: 1,
    max: 150,
    defaultValue: 25,
    timeoutMs: 30000,
  });

  if (age !== null) {
    writeln(colors.green(`Age recorded: ${age}`));
  }
  writeln('');

  // Confirm prompt
  const subscribe = await confirmPrompt({
    message: 'Would you like to subscribe to our newsletter?',
    defaultValue: false,
    timeoutMs: 30000,
  });

  if (subscribe !== null) {
    writeln(subscribe ? colors.green('✓ Subscribed!') : colors.gray('Maybe next time.'));
  }
  writeln('');

  // Choice prompt
  const theme = await choicePrompt({
    message: 'Select your preferred theme:',
    choices: [
      { label: 'Light', value: 'light', key: 'l' },
      { label: 'Dark', value: 'dark', key: 'd' },
      { label: 'System', value: 'system', key: 's' },
    ],
    defaultValue: 'system',
    timeoutMs: 30000,
  });

  if (theme !== null) {
    writeln(colors.green(`Theme set to: ${theme}`));
  }
  writeln('');

  // Password prompt (demo only - don't actually collect passwords)
  writeln(colors.gray('Password prompt demo (type anything):'));
  const password = await passwordPrompt({
    message: 'Enter password:',
    mask: '•',
    validate: validators.minLength(4, 'Password must be at least 4 characters'),
    timeoutMs: 30000,
  });

  if (password !== null) {
    writeln(colors.green(`✓ Password accepted (${password.length} characters)`));
  }

  await pause();
}

/**
 * Pause and wait for user input
 */
async function pause(): Promise<void> {
  writeln('');
  await textPrompt({
    message: 'Press Enter to continue...',
    timeoutMs: 60000,
  });
}

/**
 * Sleep for specified milliseconds
 */
function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Main demo menu
 */
async function mainMenu(): Promise<void> {
  const demos: Record<string, DemoFunction> = {
    'colors': demoColors,
    'boxes': demoBoxes,
    'tables': demoTables,
    'dividers': demoDividers,
    'spinners': demoSpinners,
    'progress': demoProgressBars,
    'menus': demoMenus,
    'prompts': demoPrompts,
  };

  let running = true;
  const maxIterations = 100;
  let iteration = 0;

  while (running && iteration < maxIterations) {
    iteration++;
    clearScreen();
    displayBanner();

    const menuItems = [
      { label: '🎨 Colors & Styling', value: 'colors', description: 'Demonstrate color and text styling capabilities' },
      { label: '📦 Box Drawing', value: 'boxes', description: 'Show box drawing with various styles' },
      { label: '📊 Tables', value: 'tables', description: 'Display tabular data in different formats' },
      { label: '➖ Dividers', value: 'dividers', description: 'Show divider and separator styles' },
      { label: '⏳ Spinners', value: 'spinners', description: 'Animated loading spinners' },
      { label: '📈 Progress Bars', value: 'progress', description: 'Progress bar demonstrations' },
      { label: '📋 Interactive Menus', value: 'menus', description: 'Single and multi-select menus' },
      { label: '✏️ Prompts', value: 'prompts', description: 'Various input prompts' },
      { label: '🚀 Run All Demos', value: 'all', description: 'Run all demonstrations sequentially' },
      { label: '❌ Exit', value: 'exit', description: 'Exit the demo application' },
    ];

    const selection = await selectMenu({
      title: 'Demo Selection',
      message: 'Choose a demo to run:',
      items: menuItems,
      pageSize: 12,
      timeoutMs: 120000,
    });

    if (selection === null || selection === 'exit') {
      running = false;
      continue;
    }

    if (selection === 'all') {
      for (const demo of Object.values(demos)) {
        await demo();
      }
      continue;
    }

    const demoFn = demos[selection];
    if (demoFn !== undefined) {
      await demoFn();
    }
  }

  // Goodbye message
  clearScreen();
  writeln(box([
    '',
    'Thank you for trying CLI-UI Toolkit!',
    '',
    'Check out the documentation for more features.',
    '',
  ], {
    style: 'double',
    title: ' Goodbye ',
    titleAlign: 'center',
    padding: { left: 4, right: 4, top: 0, bottom: 0 },
    borderColor: colors.cyan,
    titleColor: colors.yellow,
  }));
  writeln('');
}

/**
 * Run a quick non-interactive demo for CI/testing
 */
async function quickDemo(): Promise<void> {
  displayBanner();

  writeln(colors.bold('Quick Demo Mode\n'));

  // Colors
  writeln(colors.bold('Colors:'));
  writeln(`  ${colors.red('Red')} ${colors.green('Green')} ${colors.blue('Blue')} ${colors.yellow('Yellow')}`);
  writeln('');

  // Box
  writeln(box('Hello, CLI-UI!', { style: 'round', padding: 1, borderColor: colors.cyan }));
  writeln('');

  // Table
  const columns = [
    { header: 'Feature', align: 'left' as const },
    { header: 'Status', align: 'center' as const },
  ];
  const data = [
    ['Colors', '✓'],
    ['Boxes', '✓'],
    ['Tables', '✓'],
    ['Spinners', '✓'],
    ['Progress', '✓'],
    ['Menus', '✓'],
    ['Prompts', '✓'],
  ];
  writeln(table(columns, data, { style: 'single', compact: true }));
  writeln('');

  // Spinner demo
  const spinner = new Spinner({ style: 'dots', text: 'Loading...', color: colors.cyan });
  spinner.start();
  await sleep(2000);
  spinner.succeed('Complete!');

  // Progress bar demo
  writeln('');
  const progressBar = new ProgressBar({ total: 100, width: 40, completeColor: colors.green });
  progressBar.start();
  const iterations = 20;
  for (let i = 0; i <= iterations; i++) {
    progressBar.update(i * 5);
    await sleep(100);
  }

  writeln('\n' + colors.green('Quick demo complete!'));
}

/**
 * Main entry point
 */
async function main(): Promise<void> {
  const args = process.argv.slice(2);

  if (args.includes('--quick') || args.includes('-q')) {
    await quickDemo();
    return;
  }

  if (args.includes('--help') || args.includes('-h')) {
    writeln('CLI-UI Toolkit - Demo Application');
    writeln('');
    writeln('Usage: cli-ui [options]');
    writeln('');
    writeln('Options:');
    writeln('  -h, --help   Show this help message');
    writeln('  -q, --quick  Run a quick non-interactive demo');
    writeln('');
    return;
  }

  try {
    await mainMenu();
  } catch (error) {
    if (error instanceof Error) {
      writeln(colors.red(`Error: ${error.message}`));
    }
    process.exit(1);
  }
}

// Run main
main().catch((error: unknown) => {
  if (error instanceof Error) {
    console.error(colors.red(`Fatal error: ${error.message}`));
  }
  process.exit(1);
});
