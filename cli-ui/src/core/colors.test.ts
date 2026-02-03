/**
 * Unit tests for colors module
 */

import {
  fg,
  bg,
  style,
  fg256,
  bg256,
  fgRgb,
  bgRgb,
  hexToRgb,
  fgHex,
  bgHex,
  stripAnsi,
  visibleLength,
  colors,
} from './colors';

describe('colors module', () => {
  describe('fg (foreground colors)', () => {
    it('should apply red foreground color', () => {
      const result = fg('red', 'test');
      expect(result).toContain('\x1b[31m');
      expect(result).toContain('test');
      expect(result).toContain('\x1b[0m');
    });

    it('should apply green foreground color', () => {
      const result = fg('green', 'hello');
      expect(result).toContain('\x1b[32m');
      expect(result).toContain('hello');
    });

    it('should apply bright colors', () => {
      const result = fg('brightBlue', 'bright');
      expect(result).toContain('\x1b[94m');
    });
  });

  describe('bg (background colors)', () => {
    it('should apply background color', () => {
      const result = bg('bgRed', 'test');
      expect(result).toContain('\x1b[41m');
      expect(result).toContain('test');
    });

    it('should apply bright background', () => {
      const result = bg('bgBrightGreen', 'test');
      expect(result).toContain('\x1b[102m');
    });
  });

  describe('style', () => {
    it('should apply bold style', () => {
      const result = style('bold', 'test');
      expect(result).toContain('\x1b[1m');
      expect(result).toContain('\x1b[22m');
    });

    it('should apply underline style', () => {
      const result = style('underline', 'test');
      expect(result).toContain('\x1b[4m');
      expect(result).toContain('\x1b[24m');
    });

    it('should apply italic style', () => {
      const result = style('italic', 'test');
      expect(result).toContain('\x1b[3m');
    });
  });

  describe('fg256', () => {
    it('should apply 256-color foreground', () => {
      const result = fg256(196, 'test');
      expect(result).toContain('\x1b[38;5;196m');
    });

    it('should throw for invalid color code', () => {
      expect(() => fg256(-1, 'test')).toThrow(RangeError);
      expect(() => fg256(256, 'test')).toThrow(RangeError);
    });
  });

  describe('bg256', () => {
    it('should apply 256-color background', () => {
      const result = bg256(45, 'test');
      expect(result).toContain('\x1b[48;5;45m');
    });

    it('should throw for invalid color code', () => {
      expect(() => bg256(-1, 'test')).toThrow(RangeError);
      expect(() => bg256(300, 'test')).toThrow(RangeError);
    });
  });

  describe('fgRgb and bgRgb', () => {
    it('should apply RGB foreground color', () => {
      const result = fgRgb(255, 128, 0, 'test');
      expect(result).toContain('\x1b[38;2;255;128;0m');
    });

    it('should apply RGB background color', () => {
      const result = bgRgb(100, 150, 200, 'test');
      expect(result).toContain('\x1b[48;2;100;150;200m');
    });

    it('should throw for invalid RGB values', () => {
      expect(() => fgRgb(-1, 0, 0, 'test')).toThrow(RangeError);
      expect(() => fgRgb(0, 256, 0, 'test')).toThrow(RangeError);
      expect(() => fgRgb(0, 0, 1.5, 'test')).toThrow(RangeError);
    });
  });

  describe('hexToRgb', () => {
    it('should convert hex to RGB', () => {
      expect(hexToRgb('#FF0000')).toEqual([255, 0, 0]);
      expect(hexToRgb('00FF00')).toEqual([0, 255, 0]);
      expect(hexToRgb('#0000FF')).toEqual([0, 0, 255]);
      expect(hexToRgb('#FFFFFF')).toEqual([255, 255, 255]);
    });

    it('should throw for invalid hex', () => {
      expect(() => hexToRgb('invalid')).toThrow();
      expect(() => hexToRgb('#GGG')).toThrow();
      expect(() => hexToRgb('#12345')).toThrow();
    });
  });

  describe('fgHex and bgHex', () => {
    it('should apply hex foreground color', () => {
      const result = fgHex('#FF0000', 'test');
      expect(result).toContain('\x1b[38;2;255;0;0m');
    });

    it('should apply hex background color', () => {
      const result = bgHex('#00FF00', 'test');
      expect(result).toContain('\x1b[48;2;0;255;0m');
    });
  });

  describe('stripAnsi', () => {
    it('should remove ANSI codes from string', () => {
      const colored = fg('red', 'test');
      expect(stripAnsi(colored)).toBe('test');
    });

    it('should handle string without ANSI codes', () => {
      expect(stripAnsi('plain text')).toBe('plain text');
    });

    it('should handle empty string', () => {
      expect(stripAnsi('')).toBe('');
    });

    it('should handle multiple ANSI sequences', () => {
      const multiStyled = fg('red', style('bold', 'hello'));
      expect(stripAnsi(multiStyled)).toBe('hello');
    });
  });

  describe('visibleLength', () => {
    it('should return correct length for colored text', () => {
      const colored = fg('red', 'test');
      expect(visibleLength(colored)).toBe(4);
    });

    it('should return correct length for styled text', () => {
      const styled = style('bold', 'hello world');
      expect(visibleLength(styled)).toBe(11);
    });

    it('should handle plain text', () => {
      expect(visibleLength('plain')).toBe(5);
    });
  });

  describe('colors object', () => {
    it('should have color functions', () => {
      expect(typeof colors.red).toBe('function');
      expect(typeof colors.green).toBe('function');
      expect(typeof colors.blue).toBe('function');
    });

    it('should apply colors correctly', () => {
      const result = colors.cyan('hello');
      expect(result).toContain('\x1b[36m');
      expect(result).toContain('hello');
    });

    it('should have style functions', () => {
      expect(typeof colors.bold).toBe('function');
      expect(typeof colors.underline).toBe('function');
    });

    it('should have utility functions', () => {
      expect(colors.stripAnsi).toBe(stripAnsi);
      expect(colors.visibleLength).toBe(visibleLength);
    });
  });
});
