import { solveYear2016 } from './year2016';

describe('solveYear2016', () => {
  it('solves both navigation parts', () => {
    expect(solveYear2016(1, 1, ['R5, L5, R5, R3'])).toBe('12');
    expect(solveYear2016(1, 2, ['R8, R4, R4, R8'])).toBe('4');
  });

  it('produces the standard and diamond keypad codes', () => {
    const input = ['ULL', 'RRDDD', 'LURDL', 'UUUUD'];
    expect(solveYear2016(2, 1, input)).toBe('1985');
    expect(solveYear2016(2, 2, input)).toBe('5DB3');
  });

  it('leaves placeholder solvers unimplemented', () => {
    expect(solveYear2016(3, 1, [''])).toBeUndefined();
  });
});
