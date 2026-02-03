/**
 * Unit tests for table module
 */

import { table, simpleTable, keyValueTable } from './table';

describe('table module', () => {
  describe('table function', () => {
    it('should create a basic table', () => {
      const columns = [
        { header: 'Name' },
        { header: 'Age' },
      ];
      const data = [
        ['Alice', 30],
        ['Bob', 25],
      ];

      const result = table(columns, data);
      expect(result).toContain('Name');
      expect(result).toContain('Age');
      expect(result).toContain('Alice');
      expect(result).toContain('Bob');
      expect(result).toContain('30');
      expect(result).toContain('25');
    });

    it('should support different border styles', () => {
      const columns = [{ header: 'Test' }];
      const data = [['Value']];

      const single = table(columns, data, { style: 'single' });
      expect(single).toContain('┌');

      const double = table(columns, data, { style: 'double' });
      expect(double).toContain('╔');

      const round = table(columns, data, { style: 'round' });
      expect(round).toContain('╭');
    });

    it('should support column alignment', () => {
      const columns = [
        { header: 'Left', align: 'left' as const },
        { header: 'Center', align: 'center' as const },
        { header: 'Right', align: 'right' as const },
      ];
      const data = [['A', 'B', 'C']];

      const result = table(columns, data);
      expect(result).toContain('Left');
      expect(result).toContain('Center');
      expect(result).toContain('Right');
    });

    it('should support compact mode', () => {
      const columns = [{ header: 'Col' }];
      const data = [['A'], ['B']];

      const normal = table(columns, data, { compact: false });
      const compact = table(columns, data, { compact: true });

      // Compact should have fewer lines (no row separators)
      expect(compact.split('\n').length).toBeLessThan(normal.split('\n').length);
    });

    it('should handle empty data', () => {
      const columns = [{ header: 'Empty' }];
      const result = table(columns, []);
      expect(result).toContain('Empty');
    });

    it('should support hiding header', () => {
      const columns = [{ header: 'Hidden' }];
      const data = [['Value']];

      const result = table(columns, data, { showHeader: false });
      expect(result).not.toContain('Hidden');
      expect(result).toContain('Value');
    });

    it('should support custom formatters', () => {
      const columns = [
        { header: 'Amount', formatter: (v: unknown): string => `$${v}` },
      ];
      const data = [[100]];

      const result = table(columns, data);
      expect(result).toContain('$100');
    });

    it('should handle null and undefined values', () => {
      const columns = [{ header: 'Value' }];
      const data = [[null], [undefined]];

      const result = table(columns, data);
      // Should not throw and should render empty cells
      expect(result).toContain('│');
    });

    it('should support object-based rows', () => {
      const columns = [
        { header: 'Name' },
        { header: 'Score' },
      ];
      const data = [
        { name: 'Alice', score: 95 },
        { name: 'Bob', score: 87 },
      ];

      const result = table(columns, data);
      expect(result).toContain('Alice');
      expect(result).toContain('Bob');
    });
  });

  describe('simpleTable function', () => {
    it('should create a table from array of objects', () => {
      const data = [
        { name: 'Alice', age: 30 },
        { name: 'Bob', age: 25 },
      ];

      const result = simpleTable(data);
      expect(result).toContain('Name');
      expect(result).toContain('Age');
      expect(result).toContain('Alice');
      expect(result).toContain('Bob');
    });

    it('should return empty string for empty array', () => {
      const result = simpleTable([]);
      expect(result).toBe('');
    });

    it('should capitalize headers', () => {
      const data = [{ first_name: 'Test' }];
      const result = simpleTable(data);
      expect(result).toContain('First');
    });
  });

  describe('keyValueTable function', () => {
    it('should create a key-value table', () => {
      const data = {
        Name: 'Test App',
        Version: '1.0.0',
        Author: 'Developer',
      };

      const result = keyValueTable(data);
      expect(result).toContain('Name');
      expect(result).toContain('Test App');
      expect(result).toContain('Version');
      expect(result).toContain('1.0.0');
    });

    it('should support custom headers', () => {
      const data = { key: 'value' };
      const result = keyValueTable(data, {
        keyHeader: 'Property',
        valueHeader: 'Setting',
      });
      expect(result).toContain('Property');
      expect(result).toContain('Setting');
    });

    it('should handle empty object', () => {
      const result = keyValueTable({});
      expect(result).toContain('Key');
      expect(result).toContain('Value');
    });
  });
});
