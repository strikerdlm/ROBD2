/**
 * CLI-UI Toolkit
 * A comprehensive TypeScript CLI UI toolkit with interactive components.
 *
 * @packageDocumentation
 */

// Core exports
export * from './core/colors';
export * from './core/terminal';
export * from './core/box';
export * from './core/table';

// Component exports
export * from './components/spinner';
export * from './components/progress';
export * from './components/menu';
export * from './components/prompt';

// Default exports as namespaces
export { default as colors } from './core/colors';
export { default as terminal } from './core/terminal';
export { default as boxUtils } from './core/box';
export { default as tableUtils } from './core/table';
export { default as spinnerUtils } from './components/spinner';
export { default as progressUtils } from './components/progress';
export { default as menuUtils } from './components/menu';
export { default as promptUtils } from './components/prompt';

/** Version information */
export const VERSION = '1.0.0';
