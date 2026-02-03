"use strict";
/**
 * CLI-UI Toolkit
 * A comprehensive TypeScript CLI UI toolkit with interactive components.
 *
 * @packageDocumentation
 */
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VERSION = exports.promptUtils = exports.menuUtils = exports.progressUtils = exports.spinnerUtils = exports.tableUtils = exports.boxUtils = exports.terminal = exports.colors = void 0;
// Core exports
__exportStar(require("./core/colors"), exports);
__exportStar(require("./core/terminal"), exports);
__exportStar(require("./core/box"), exports);
__exportStar(require("./core/table"), exports);
// Component exports
__exportStar(require("./components/spinner"), exports);
__exportStar(require("./components/progress"), exports);
__exportStar(require("./components/menu"), exports);
__exportStar(require("./components/prompt"), exports);
// Default exports as namespaces
var colors_1 = require("./core/colors");
Object.defineProperty(exports, "colors", { enumerable: true, get: function () { return __importDefault(colors_1).default; } });
var terminal_1 = require("./core/terminal");
Object.defineProperty(exports, "terminal", { enumerable: true, get: function () { return __importDefault(terminal_1).default; } });
var box_1 = require("./core/box");
Object.defineProperty(exports, "boxUtils", { enumerable: true, get: function () { return __importDefault(box_1).default; } });
var table_1 = require("./core/table");
Object.defineProperty(exports, "tableUtils", { enumerable: true, get: function () { return __importDefault(table_1).default; } });
var spinner_1 = require("./components/spinner");
Object.defineProperty(exports, "spinnerUtils", { enumerable: true, get: function () { return __importDefault(spinner_1).default; } });
var progress_1 = require("./components/progress");
Object.defineProperty(exports, "progressUtils", { enumerable: true, get: function () { return __importDefault(progress_1).default; } });
var menu_1 = require("./components/menu");
Object.defineProperty(exports, "menuUtils", { enumerable: true, get: function () { return __importDefault(menu_1).default; } });
var prompt_1 = require("./components/prompt");
Object.defineProperty(exports, "promptUtils", { enumerable: true, get: function () { return __importDefault(prompt_1).default; } });
/** Version information */
exports.VERSION = '1.0.0';
//# sourceMappingURL=index.js.map