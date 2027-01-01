import { solveYear2023 } from './year2023';

const schematic = [
  '467..114..',
  '...*......',
  '..35..633.',
  '......#...',
  '617*......',
  '.....+.58.',
  '..592.....',
  '......755.',
  '...$.*....',
  '.664.598..',
];

const scratchcards = [
  'Card 1: 41 48 83 86 17 | 83 86  6 31 17  9 48 53',
  'Card 2: 13 32 20 16 61 | 61 30 68 82 17 32 24 19',
  'Card 3:  1 21 53 59 44 | 69 82 63 72 16 21 14  1',
  'Card 4: 41 92 73 84 69 | 59 84 76 51 58  5 54 83',
  'Card 5: 87 83 26 28 32 | 88 30 70 12 93 22 82 36',
  'Card 6: 31 18 13 56 72 | 74 77 10 23 35 67 36 11',
];

describe('solveYear2023', () => {
  it('solves calibration values with overlapping digit words', async () => {
    expect(
      await solveYear2023(1, 1, [
        '1abc2',
        'pqr3stu8vwx',
        'a1b2c3d4e5f',
        'treb7uchet',
      ]),
    ).toBe('142');
    expect(
      await solveYear2023(1, 2, [
        '1onebc2',
        'aonetwo',
        'twocrqvjsix5threethree',
      ]),
    ).toBe('47');
  });

  it('solves cube games and their minimum powers', async () => {
    const games = [
      'Game 1: 3 blue, 4 red; 1 red, 2 green, 6 blue; 2 green',
      'Game 2: 1 blue, 2 green; 3 green, 4 blue, 1 red; 1 green, 1 blue',
      'Game 3: 8 green, 6 blue, 20 red; 5 blue, 4 red, 13 green; 5 green, 1 red',
      'Game 4: 1 green, 3 red, 6 blue; 3 green, 6 red; 3 green, 15 blue, 14 red',
      'Game 5: 6 red, 1 blue, 3 green; 2 blue, 1 red, 2 green',
    ];
    expect(await solveYear2023(2, 1, games)).toBe('8');
    expect(await solveYear2023(2, 2, games)).toBe('2286');
  });

  it('solves engine part numbers and gear ratios', async () => {
    expect(await solveYear2023(3, 1, schematic)).toBe('4361');
    expect(await solveYear2023(3, 2, schematic)).toBe('467835');
  });

  it('solves scratchcard scores and copy totals', async () => {
    expect(await solveYear2023(4, 1, scratchcards)).toBe('13');
    expect(await solveYear2023(4, 2, scratchcards)).toBe('30');
  });

  it('returns undefined for legacy solver stubs', async () => {
    expect(await solveYear2023(5, 1, [])).toBeUndefined();
  });
});
