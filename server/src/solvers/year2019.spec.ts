import { solveYear2019 } from './year2019';

describe('solveYear2019', () => {
  it('calculates fuel with and without residual fuel', () => {
    expect(solveYear2019(1, 1, ['12', '14', '1969', '100756'])).toBe('34241');
    expect(solveYear2019(1, 2, ['14', '1969', '100756'])).toBe('51314');
  });

  it('runs representative Intcode programs', () => {
    expect(solveYear2019(5, 1, ['3,9,8,9,10,9,4,9,99,-1,8'])).toBe('0');
  });

  it('finds the sample wire intersections', () => {
    const wire1 = [
      'R75',
      'D30',
      'R83',
      'U83',
      'L12',
      'D49',
      'R71',
      'U7',
      'L72',
    ];
    const wire2 = ['U62', 'R66', 'U55', 'R34', 'D71', 'R55', 'D58', 'R83'];
    expect(solveYear2019(3, 1, [wire1.join(','), wire2.join(',')])).toBe('159');
  });

  it('applies password rules', () => {
    expect(solveYear2019(4, 1, ['223679-223679'])).toBe('1');
    expect(solveYear2019(4, 2, ['112233-112233'])).toBe('1');
  });

  it('returns the BOOST keycode for relative-base programs', () => {
    expect(
      solveYear2019(9, 1, [
        '109,1,204,-1,1001,100,1,100,1008,100,16,101,1006,101,0,99',
      ]),
    ).toBe('99');
  });
});
