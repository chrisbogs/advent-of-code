import { solveYear2015 } from './year2015';

describe('solveYear2015', () => {
  it('solves floor and basement examples', () => {
    expect(solveYear2015(1, 1, ['(()(()('])).toBe('3');
    expect(solveYear2015(1, 2, ['()())'])).toBe('5');
  });

  it('solves wrapping and ribbon examples', () => {
    expect(solveYear2015(2, 1, ['2x3x4'])).toBe('58');
    expect(solveYear2015(2, 2, ['1x1x10'])).toBe('14');
  });

  it('tracks Santa and robot deliveries', () => {
    expect(solveYear2015(3, 1, ['^>v<'])).toBe('4');
    expect(solveYear2015(3, 2, ['^v^v^v^v^v'])).toBe('11');
  });

  it('leaves placeholder solvers unimplemented', () => {
    expect(solveYear2015(4, 1, ['secret'])).toBeUndefined();
  });
});
