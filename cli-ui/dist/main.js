#!/usr/bin/env node
"use strict";
/**
 * CLI-UI Main Application
 * A comprehensive demo and entry point for the CLI UI toolkit.
 */
Object.defineProperty(exports, "__esModule", { value: true });
const index_1 = require("./index");
/**
 * Display the welcome banner
 */
function displayBanner() {
    const banner = `
   ██████╗██╗     ██╗      ██╗   ██╗██╗
  ██╔════╝██║     ██║      ██║   ██║██║
  ██║     ██║     ██║█████╗██║   ██║██║
  ██║     ██║     ██║╚════╝██║   ██║██║
  ╚██████╗███████╗██║      ╚██████╔╝██║
   ╚═════╝╚══════╝╚═╝       ╚═════╝ ╚═╝
  `;
    (0, index_1.writeln)(index_1.colors.cyan(banner));
    (0, index_1.writeln)(index_1.colors.bold('  Welcome to CLI-UI Toolkit v1.0.0'));
    (0, index_1.writeln)(index_1.colors.gray('  A comprehensive TypeScript CLI UI toolkit'));
    (0, index_1.writeln)('');
}
/**
 * Demo: Colors and Styling
 */
async function demoColors() {
    (0, index_1.writeln)(index_1.colors.bold('\n🎨 Colors and Styling Demo\n'));
    (0, index_1.writeln)('Foreground Colors:');
    const fgColors = ['red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white', 'gray'];
    for (const color of fgColors) {
        (0, index_1.write)(index_1.colors[color](`  ${color}  `));
    }
    (0, index_1.writeln)('\n');
    (0, index_1.writeln)('Bright Colors:');
    const brightColors = ['brightRed', 'brightGreen', 'brightYellow', 'brightBlue', 'brightMagenta', 'brightCyan'];
    for (const color of brightColors) {
        (0, index_1.write)(index_1.colors[color](`  ${color.replace('bright', '')}  `));
    }
    (0, index_1.writeln)('\n');
    (0, index_1.writeln)('Text Styles:');
    (0, index_1.writeln)(`  ${index_1.colors.bold('Bold')}  ${index_1.colors.dim('Dim')}  ${index_1.colors.italic('Italic')}  ${index_1.colors.underline('Underline')}  ${index_1.colors.strikethrough('Strikethrough')}  ${index_1.colors.inverse('Inverse')}`);
    (0, index_1.writeln)('');
    (0, index_1.writeln)('Combined Styles:');
    (0, index_1.writeln)(`  ${index_1.colors.bold(index_1.colors.red('Bold Red'))}  ${index_1.colors.underline(index_1.colors.blue('Underline Blue'))}  ${index_1.colors.italic(index_1.colors.green('Italic Green'))}`);
    (0, index_1.writeln)('');
    await pause();
}
/**
 * Demo: Box Drawing
 */
async function demoBoxes() {
    (0, index_1.writeln)(index_1.colors.bold('\n📦 Box Drawing Demo\n'));
    // Simple box
    (0, index_1.writeln)((0, index_1.box)('Simple box with default style', { padding: 1 }));
    (0, index_1.writeln)('');
    // Different styles
    const styles = ['single', 'double', 'round', 'bold', 'classic'];
    for (const style of styles) {
        (0, index_1.writeln)((0, index_1.box)(`${style} style`, { style, padding: { left: 2, right: 2, top: 0, bottom: 0 } }));
    }
    (0, index_1.writeln)('');
    // Box with title
    (0, index_1.writeln)((0, index_1.box)(['Welcome to CLI-UI', '', 'A powerful toolkit for', 'building terminal UIs'], {
        style: 'double',
        title: ' Information ',
        titleAlign: 'center',
        padding: 1,
        borderColor: index_1.colors.cyan,
        titleColor: index_1.colors.yellow,
    }));
    await pause();
}
/**
 * Demo: Tables
 */
async function demoTables() {
    (0, index_1.writeln)(index_1.colors.bold('\n📊 Table Demo\n'));
    // Simple table
    const columns = [
        { header: 'ID', align: 'right', width: 6 },
        { header: 'Name', align: 'left' },
        { header: 'Status', align: 'center' },
        { header: 'Score', align: 'right' },
    ];
    const data = [
        [1, 'Alice', '✓ Active', 95],
        [2, 'Bob', '✓ Active', 87],
        [3, 'Charlie', '⏸ Paused', 72],
        [4, 'Diana', '✓ Active', 91],
        [5, 'Eve', '✗ Inactive', 68],
    ];
    (0, index_1.writeln)((0, index_1.table)(columns, data, {
        style: 'round',
        headerStyle: index_1.colors.bold,
        borderColor: index_1.colors.gray,
        compact: false,
    }));
    (0, index_1.writeln)('');
    // Key-value table
    (0, index_1.writeln)(index_1.colors.gray('System Information:'));
    (0, index_1.writeln)((0, index_1.keyValueTable)({
        'Node Version': process.version,
        'Platform': process.platform,
        'Architecture': process.arch,
        'Terminal': `${(0, index_1.getTerminalSize)().columns}x${(0, index_1.getTerminalSize)().rows}`,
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
async function demoDividers() {
    (0, index_1.writeln)(index_1.colors.bold('\n➖ Dividers Demo\n'));
    const termWidth = Math.min((0, index_1.getTerminalSize)().columns, 60);
    (0, index_1.writeln)((0, index_1.divider)(termWidth, 'single'));
    (0, index_1.writeln)((0, index_1.divider)(termWidth, 'double'));
    (0, index_1.writeln)((0, index_1.divider)(termWidth, 'bold'));
    (0, index_1.writeln)('');
    (0, index_1.writeln)((0, index_1.labeledDivider)('Section 1', termWidth, 'single', 'left'));
    (0, index_1.writeln)((0, index_1.labeledDivider)('Centered', termWidth, 'double', 'center'));
    (0, index_1.writeln)((0, index_1.labeledDivider)('Section End', termWidth, 'single', 'right'));
    await pause();
}
/**
 * Demo: Spinners
 */
async function demoSpinners() {
    (0, index_1.writeln)(index_1.colors.bold('\n⏳ Spinners Demo\n'));
    (0, index_1.writeln)(index_1.colors.gray('Showing different spinner styles (2 seconds each):\n'));
    const spinnerStyles = ['dots', 'dots2', 'line', 'pipe', 'star', 'bounce', 'arc', 'arrow'];
    for (const style of spinnerStyles) {
        const spinner = new index_1.Spinner({
            style,
            text: `${style} spinner`,
            color: index_1.colors.cyan,
        });
        spinner.start();
        await sleep(2000);
        spinner.succeed(`${style} complete!`);
    }
    (0, index_1.writeln)('');
    await pause();
}
/**
 * Demo: Progress Bars
 */
async function demoProgressBars() {
    (0, index_1.writeln)(index_1.colors.bold('\n📈 Progress Bars Demo\n'));
    // Default progress bar
    (0, index_1.writeln)(index_1.colors.gray('Default style:'));
    const bar1 = new index_1.ProgressBar({
        total: 100,
        width: 40,
        showPercent: true,
        completeColor: index_1.colors.green,
    });
    bar1.start();
    const maxIterations = 100;
    for (let i = 0; i <= maxIterations; i++) {
        bar1.update(i);
        await sleep(30);
    }
    (0, index_1.writeln)('');
    // Classic style with ETA
    (0, index_1.writeln)(index_1.colors.gray('Classic style with ETA:'));
    const bar2 = new index_1.ProgressBar({
        style: 'classic',
        total: 50,
        width: 30,
        showPercent: true,
        showETA: true,
        showElapsed: true,
        completeColor: index_1.colors.blue,
    });
    bar2.start();
    const bar2Iterations = 50;
    for (let i = 0; i <= bar2Iterations; i++) {
        bar2.update(i);
        await sleep(50);
    }
    (0, index_1.writeln)('');
    // Block style
    (0, index_1.writeln)(index_1.colors.gray('Block style:'));
    const bar3 = new index_1.ProgressBar({
        style: 'block',
        total: 100,
        width: 40,
        showPercent: true,
        showCount: true,
        completeColor: index_1.colors.magenta,
        bracketColor: index_1.colors.gray,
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
async function demoMenus() {
    (0, index_1.writeln)(index_1.colors.bold('\n📋 Interactive Menu Demo\n'));
    // Single select menu
    const menuItems = [
        { label: 'View Profile', value: 'profile', description: 'View your user profile' },
        { label: 'Settings', value: 'settings', description: 'Configure application settings' },
        { label: 'Notifications', value: 'notifications', hint: '3 new', description: 'View your notifications' },
        { label: 'Help', value: 'help', description: 'Get help and documentation' },
        { label: 'Admin Panel', value: 'admin', disabled: true, description: 'Requires admin privileges' },
        { label: 'Logout', value: 'logout', description: 'Sign out of your account' },
    ];
    (0, index_1.writeln)(index_1.colors.gray('Use ↑/↓ to navigate, Enter to select, Esc to cancel:\n'));
    const selected = await (0, index_1.selectMenu)({
        title: 'Main Menu',
        message: 'What would you like to do?',
        items: menuItems,
        pointer: '❯',
        instructions: '↑/↓ navigate, enter select, esc cancel',
        timeoutMs: 30000,
    });
    if (selected !== null) {
        (0, index_1.writeln)(index_1.colors.green(`\n✓ Selected: ${selected}`));
    }
    else {
        (0, index_1.writeln)(index_1.colors.yellow('\n⚠ No selection made'));
    }
    await pause();
    // Multi-select menu
    (0, index_1.writeln)(index_1.colors.bold('\nMulti-Select Menu:\n'));
    const features = [
        { label: 'Dark Mode', value: 'dark_mode' },
        { label: 'Notifications', value: 'notifications' },
        { label: 'Auto-save', value: 'auto_save' },
        { label: 'Spell Check', value: 'spell_check' },
        { label: 'Analytics', value: 'analytics', disabled: true },
        { label: 'Beta Features', value: 'beta' },
    ];
    const selectedFeatures = await (0, index_1.multiSelectMenu)({
        title: 'Feature Selection',
        message: 'Select features to enable:',
        items: features,
        initialSelected: [0, 2],
        minSelect: 1,
        timeoutMs: 30000,
    });
    if (selectedFeatures.length > 0) {
        (0, index_1.writeln)(index_1.colors.green(`\n✓ Selected features: ${selectedFeatures.join(', ')}`));
    }
    else {
        (0, index_1.writeln)(index_1.colors.yellow('\n⚠ No features selected'));
    }
    await pause();
}
/**
 * Demo: Prompts
 */
async function demoPrompts() {
    (0, index_1.writeln)(index_1.colors.bold('\n✏️ Prompts Demo\n'));
    // Text prompt
    const name = await (0, index_1.textPrompt)({
        message: 'What is your name?',
        defaultValue: 'User',
        validate: index_1.validators.combine(index_1.validators.required(), index_1.validators.minLength(2, 'Name must be at least 2 characters')),
        timeoutMs: 30000,
    });
    if (name !== null) {
        (0, index_1.writeln)(index_1.colors.green(`Hello, ${name}!`));
    }
    (0, index_1.writeln)('');
    // Number prompt
    const age = await (0, index_1.numberPrompt)({
        message: 'What is your age?',
        min: 1,
        max: 150,
        defaultValue: 25,
        timeoutMs: 30000,
    });
    if (age !== null) {
        (0, index_1.writeln)(index_1.colors.green(`Age recorded: ${age}`));
    }
    (0, index_1.writeln)('');
    // Confirm prompt
    const subscribe = await (0, index_1.confirmPrompt)({
        message: 'Would you like to subscribe to our newsletter?',
        defaultValue: false,
        timeoutMs: 30000,
    });
    if (subscribe !== null) {
        (0, index_1.writeln)(subscribe ? index_1.colors.green('✓ Subscribed!') : index_1.colors.gray('Maybe next time.'));
    }
    (0, index_1.writeln)('');
    // Choice prompt
    const theme = await (0, index_1.choicePrompt)({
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
        (0, index_1.writeln)(index_1.colors.green(`Theme set to: ${theme}`));
    }
    (0, index_1.writeln)('');
    // Password prompt (demo only - don't actually collect passwords)
    (0, index_1.writeln)(index_1.colors.gray('Password prompt demo (type anything):'));
    const password = await (0, index_1.passwordPrompt)({
        message: 'Enter password:',
        mask: '•',
        validate: index_1.validators.minLength(4, 'Password must be at least 4 characters'),
        timeoutMs: 30000,
    });
    if (password !== null) {
        (0, index_1.writeln)(index_1.colors.green(`✓ Password accepted (${password.length} characters)`));
    }
    await pause();
}
/**
 * Pause and wait for user input
 */
async function pause() {
    (0, index_1.writeln)('');
    await (0, index_1.textPrompt)({
        message: 'Press Enter to continue...',
        timeoutMs: 60000,
    });
}
/**
 * Sleep for specified milliseconds
 */
function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}
/**
 * Main demo menu
 */
async function mainMenu() {
    const demos = {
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
        (0, index_1.clearScreen)();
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
        const selection = await (0, index_1.selectMenu)({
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
    (0, index_1.clearScreen)();
    (0, index_1.writeln)((0, index_1.box)([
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
        borderColor: index_1.colors.cyan,
        titleColor: index_1.colors.yellow,
    }));
    (0, index_1.writeln)('');
}
/**
 * Run a quick non-interactive demo for CI/testing
 */
async function quickDemo() {
    displayBanner();
    (0, index_1.writeln)(index_1.colors.bold('Quick Demo Mode\n'));
    // Colors
    (0, index_1.writeln)(index_1.colors.bold('Colors:'));
    (0, index_1.writeln)(`  ${index_1.colors.red('Red')} ${index_1.colors.green('Green')} ${index_1.colors.blue('Blue')} ${index_1.colors.yellow('Yellow')}`);
    (0, index_1.writeln)('');
    // Box
    (0, index_1.writeln)((0, index_1.box)('Hello, CLI-UI!', { style: 'round', padding: 1, borderColor: index_1.colors.cyan }));
    (0, index_1.writeln)('');
    // Table
    const columns = [
        { header: 'Feature', align: 'left' },
        { header: 'Status', align: 'center' },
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
    (0, index_1.writeln)((0, index_1.table)(columns, data, { style: 'single', compact: true }));
    (0, index_1.writeln)('');
    // Spinner demo
    const spinner = new index_1.Spinner({ style: 'dots', text: 'Loading...', color: index_1.colors.cyan });
    spinner.start();
    await sleep(2000);
    spinner.succeed('Complete!');
    // Progress bar demo
    (0, index_1.writeln)('');
    const progressBar = new index_1.ProgressBar({ total: 100, width: 40, completeColor: index_1.colors.green });
    progressBar.start();
    const iterations = 20;
    for (let i = 0; i <= iterations; i++) {
        progressBar.update(i * 5);
        await sleep(100);
    }
    (0, index_1.writeln)('\n' + index_1.colors.green('Quick demo complete!'));
}
/**
 * Main entry point
 */
async function main() {
    const args = process.argv.slice(2);
    if (args.includes('--quick') || args.includes('-q')) {
        await quickDemo();
        return;
    }
    if (args.includes('--help') || args.includes('-h')) {
        (0, index_1.writeln)('CLI-UI Toolkit - Demo Application');
        (0, index_1.writeln)('');
        (0, index_1.writeln)('Usage: cli-ui [options]');
        (0, index_1.writeln)('');
        (0, index_1.writeln)('Options:');
        (0, index_1.writeln)('  -h, --help   Show this help message');
        (0, index_1.writeln)('  -q, --quick  Run a quick non-interactive demo');
        (0, index_1.writeln)('');
        return;
    }
    try {
        await mainMenu();
    }
    catch (error) {
        if (error instanceof Error) {
            (0, index_1.writeln)(index_1.colors.red(`Error: ${error.message}`));
        }
        process.exit(1);
    }
}
// Run main
main().catch((error) => {
    if (error instanceof Error) {
        console.error(index_1.colors.red(`Fatal error: ${error.message}`));
    }
    process.exit(1);
});
//# sourceMappingURL=main.js.map