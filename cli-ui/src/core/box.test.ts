/**
 * Unit tests for box module
 */

import { box, divider, labeledDivider, alignText, wrapText, BOX_STYLES } from './box';

describe('box module', () => {
  describe('box function', () => {
    it('should create a simple box', () => {
      const result = box('Hello');
      expect(result).toContain('┌');
      expect(result).toContain('┐');
      expect(result).toContain('└');
      expect(result).toContain('┘');
      expect(result).toContain('Hello');
    });

    it('should support different styles', () => {
      const double = box('Test', { style: 'double' });
      expect(double).toContain('╔');
      expect(double).toContain('╗');

      const round = box('Test', { style: 'round' });
      expect(round).toContain('╭');
      expect(round).toContain('╮');

      const bold = box('Test', { style: 'bold' });
      expect(bold).toContain('┏');
      expect(bold).toContain('┓');
    });

    it('should support padding', () => {
      const withPadding = box('Hi', { padding: 1 });
      const lines = withPadding.split('\n');
      // Should have top padding line, content line, bottom padding line
      expect(lines.length).toBeGreaterThan(3);
    });

    it('should support title', () => {
      const withTitle = box('Content here for width', { title: 'Title' });
      expect(withTitle).toContain('Title');
    });

    it('should handle multi-line content', () => {
      const multiLine = box(['Line 1', 'Line 2', 'Line 3']);
      expect(multiLine).toContain('Line 1');
      expect(multiLine).toContain('Line 2');
      expect(multiLine).toContain('Line 3');
    });

    it('should support margin', () => {
      const withMargin = box('Test', { margin: { left: 2 } });
      const lines = withMargin.split('\n');
      // Lines should start with margin spaces
      expect(lines[0]).toMatch(/^  /);
    });

    it('should support border color function', () => {
      const colorFn = (text: string): string => `[colored]${text}[/colored]`;
      const colored = box('Test', { borderColor: colorFn });
      expect(colored).toContain('[colored]');
    });
  });

  describe('alignText function', () => {
    it('should left-align text', () => {
      const result = alignText('Hi', 10, 'left');
      expect(result).toBe('Hi        ');
    });

    it('should right-align text', () => {
      const result = alignText('Hi', 10, 'right');
      expect(result).toBe('        Hi');
    });

    it('should center-align text', () => {
      const result = alignText('Hi', 10, 'center');
      expect(result).toBe('    Hi    ');
    });

    it('should return text unchanged if width is smaller', () => {
      const result = alignText('Hello World', 5, 'left');
      expect(result).toBe('Hello World');
    });
  });

  describe('wrapText function', () => {
    it('should wrap text at specified width', () => {
      const result = wrapText('Hello world this is a test', 10);
      expect(result.length).toBeGreaterThan(1);
      for (const line of result) {
        // Visible length should be within limits (words might exceed if single word is longer)
        expect(line.length).toBeLessThanOrEqual(15);
      }
    });

    it('should return original text if width is 0 or negative', () => {
      expect(wrapText('test', 0)).toEqual(['test']);
      expect(wrapText('test', -5)).toEqual(['test']);
    });

    it('should handle empty text', () => {
      expect(wrapText('', 10)).toEqual(['']);
    });
  });

  describe('divider function', () => {
    it('should create a divider of specified width', () => {
      const result = divider(20, 'single');
      expect(result).toBe('─'.repeat(20));
    });

    it('should use double style', () => {
      const result = divider(10, 'double');
      expect(result).toBe('═'.repeat(10));
    });

    it('should use custom character', () => {
      const result = divider(5, 'single', '*');
      expect(result).toBe('*****');
    });
  });

  describe('labeledDivider function', () => {
    it('should create a divider with label', () => {
      const result = labeledDivider('Test', 30, 'single', 'center');
      expect(result).toContain(' Test ');
      expect(result).toContain('─');
    });

    it('should support left alignment', () => {
      const result = labeledDivider('Label', 30, 'single', 'left');
      expect(result.indexOf(' Label ')).toBeLessThan(10);
    });

    it('should support right alignment', () => {
      const result = labeledDivider('Label', 30, 'single', 'right');
      expect(result.indexOf(' Label ')).toBeGreaterThan(10);
    });
  });

  describe('BOX_STYLES', () => {
    it('should have all expected styles', () => {
      expect(BOX_STYLES).toHaveProperty('single');
      expect(BOX_STYLES).toHaveProperty('double');
      expect(BOX_STYLES).toHaveProperty('round');
      expect(BOX_STYLES).toHaveProperty('bold');
      expect(BOX_STYLES).toHaveProperty('classic');
    });

    it('should have complete character sets', () => {
      for (const style of Object.values(BOX_STYLES)) {
        expect(style).toHaveProperty('topLeft');
        expect(style).toHaveProperty('topRight');
        expect(style).toHaveProperty('bottomLeft');
        expect(style).toHaveProperty('bottomRight');
        expect(style).toHaveProperty('horizontal');
        expect(style).toHaveProperty('vertical');
      }
    });
  });
});
