import { solveYear2018 } from './year2018';

describe('solveYear2018', () => {
  it('returns undefined for the legacy placeholder solvers', () => {
    expect(solveYear2018(1, 1, ['+1', '-2'])).toBeUndefined();
    expect(solveYear2018(25, 2, [])).toBeUndefined();
  });
});
