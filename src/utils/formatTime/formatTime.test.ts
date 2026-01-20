import { formatFileDate, formatMinutes } from './formatTime';

describe('formatMinutes', () => {
  it('возвращает "—" для null', () => {
    expect(formatMinutes(null)).toBe('—');
  });

  it('возвращает "—" для undefined', () => {
    expect(formatMinutes(undefined)).toBe('—');
  });

  it('корректно форматирует 0 мс', () => {
    const result = formatMinutes(0);
    expect(result).toBe('0,0 мин');
  });

  it('форматирует ровно 1 минуту', () => {
    const result = formatMinutes(60_000);
    expect(result).toBe('1,0 мин');
  });

  it('форматирует дробное количество минут (1.5 мин)', () => {
    const result = formatMinutes(90_000);
    expect(result).toBe('1,5 мин');
  });
});

describe('formatFileDate', () => {
  const fixed = new Date(Date.UTC(2025, 1, 3, 4, 5, 6));

  beforeAll(() => {
    vi.useFakeTimers();
    vi.setSystemTime(fixed);
  });

  afterAll(() => {
    vi.useRealTimers();
  });

  it('возвращает строку в формате YYYY-MM-DD_HH-MM-SS', () => {
    const result = formatFileDate();
    expect(result).toBe('2025-02-03_07-05-06');
  });

  it('даёт стабильный результат при фиксированном времени', () => {
    const first = formatFileDate();
    const second = formatFileDate();
    expect(first).toBe(second);
  });
});
