import { plural } from './plural';

describe('plural', () => {
  const forms: [string, string, string] = ['запись', 'записи', 'записей'];

  it('использует форму для 1', () => {
    expect(plural(1, forms)).toBe('запись');
    expect(plural(21, forms)).toBe('запись');
    expect(plural(-1, forms)).toBe('запись');
  });

  it('использует форму для 2-4', () => {
    expect(plural(2, forms)).toBe('записи');
    expect(plural(3, forms)).toBe('записи');
    expect(plural(4, forms)).toBe('записи');
    expect(plural(22, forms)).toBe('записи');
    expect(plural(23, forms)).toBe('записи');
    expect(plural(24, forms)).toBe('записи');
  });

  it('использует форму для 0, 5-20, 25+', () => {
    expect(plural(0, forms)).toBe('записей');
    expect(plural(5, forms)).toBe('записей');
    expect(plural(10, forms)).toBe('записей');
    expect(plural(11, forms)).toBe('записей');
    expect(plural(14, forms)).toBe('записей');
    expect(plural(19, forms)).toBe('записей');
    expect(plural(20, forms)).toBe('записей');
    expect(plural(25, forms)).toBe('записей');
    expect(plural(111, forms)).toBe('записей');
  });
});
