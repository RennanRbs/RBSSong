import { DurationFormatPipe } from './duration-format.pipe';

describe('DurationFormatPipe', () => {
  const pipe = new DurationFormatPipe();

  it('should format seconds as M:SS', () => {
    expect(pipe.transform(0)).toBe('0:00');
    expect(pipe.transform(65)).toBe('1:05');
    expect(pipe.transform(90)).toBe('1:30');
    expect(pipe.transform(30)).toBe('0:30');
  });

  it('should handle null/undefined', () => {
    expect(pipe.transform(null)).toBe('0:00');
    expect(pipe.transform(undefined)).toBe('0:00');
  });
});
