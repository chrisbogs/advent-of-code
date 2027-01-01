import { solveYear2020 } from './year2020';

describe('solveYear2020', () => {
  it('finds the 2020 pairs and triples', () => {
    const input = ['1721', '979', '366', '299', '675', '1456'];
    expect(solveYear2020(1, 1, input)).toBe('514579');
    expect(solveYear2020(1, 2, input)).toBe('241861950');
  });

  it('counts valid password policies', () => {
    const input = ['1-3 a: abcde', '1-3 b: cdefg', '2-9 c: ccccccccc'];
    expect(solveYear2020(2, 1, input)).toBe('2');
    expect(solveYear2020(2, 2, input)).toBe('1');
  });

  it('counts trees for the sample map', () => {
    const map = ['..##.......', '#...#...#..', '.#....#..#.'];
    expect(solveYear2020(3, 1, map)).toBe('1');
  });

  it('calculates boarding-pass seat ids', () => {
    expect(
      solveYear2020(5, 1, [
        'FBFBBFFRLR',
        'BFFFBBFRRR',
        'FFFBBBFRRR',
        'BBFFBBFRLL',
      ]),
    ).toBe('820');
  });

  it('counts unique and common customs answers', () => {
    const input = [
      'abc',
      '',
      'a',
      'b',
      'c',
      '',
      'ab',
      'ac',
      '',
      'a',
      'a',
      'a',
      'a',
      '',
      'b',
    ];
    expect(solveYear2020(6, 1, input)).toBe('11');
    expect(solveYear2020(6, 2, input)).toBe('6');
  });
});
