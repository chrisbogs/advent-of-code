import { solveYear2017 } from './year2017';

describe('solveYear2017', () => {
  it('solves circular captcha examples', () => {
    expect(solveYear2017(1, 1, ['1122'])).toBe('3');
    expect(solveYear2017(1, 2, ['123123'])).toBe('12');
  });

  it('solves both spreadsheet checksums', () => {
    expect(solveYear2017(2, 1, ['5 1 9 5', '7 5 3', '2 4 6 8'])).toBe('18');
    expect(solveYear2017(2, 2, ['5   9    2   8', '9 4 7 3', '3 8 6 5'])).toBe(
      '9',
    );
  });

  it('counts valid passphrases and leaves other solvers unimplemented', () => {
    expect(solveYear2017(4, 1, ['aa bb cc dd ee', 'aa bb cc dd aa'])).toBe('1');
    expect(solveYear2017(4, 2, ['aa bb'])).toBeUndefined();
  });
});
