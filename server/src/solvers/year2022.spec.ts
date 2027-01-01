import { solveYear2022 } from './year2022';

const crates = [
  '    [D]    ',
  '[N] [C]    ',
  '[Z] [M] [P]',
  ' 1   2   3 ',
  '',
  'move 1 from 2 to 1',
  'move 3 from 1 to 3',
  'move 2 from 2 to 1',
  'move 1 from 1 to 2',
];

const filesystem = [
  '$ cd /',
  '$ ls',
  'dir a',
  '14848514 b.txt',
  '8504156 c.dat',
  'dir d',
  '$ cd a',
  '$ ls',
  'dir e',
  '29116 f',
  '2557 g',
  '62596 h.lst',
  '$ cd e',
  '$ ls',
  '584 i',
  '$ cd ..',
  '$ cd ..',
  '$ cd d',
  '$ ls',
  '4060174 j',
  '8033020 d.log',
  '5626152 d.ext',
  '7214296 k',
];

const monkeys = [
  'Monkey 0:',
  '  Starting items: 79, 98',
  '  Operation: new = old * 19',
  '  Test: divisible by 23',
  '    If true: throw to monkey 2',
  '    If false: throw to monkey 3',
  '',
  'Monkey 1:',
  '  Starting items: 54, 65, 75, 74',
  '  Operation: new = old + 6',
  '  Test: divisible by 19',
  '    If true: throw to monkey 2',
  '    If false: throw to monkey 0',
  '',
  'Monkey 2:',
  '  Starting items: 79, 60, 97',
  '  Operation: new = old * old',
  '  Test: divisible by 13',
  '    If true: throw to monkey 1',
  '    If false: throw to monkey 3',
  '',
  'Monkey 3:',
  '  Starting items: 74',
  '  Operation: new = old + 3',
  '  Test: divisible by 17',
  '    If true: throw to monkey 0',
  '    If false: throw to monkey 1',
];

const hills = ['Sabqponm', 'abcryxxl', 'accszExk', 'acctuvwj', 'abdefghi'];

describe('solveYear2022', () => {
  it('solves calorie counting and rock-paper-scissors', async () => {
    const calories = [
      '1000',
      '2000',
      '3000',
      '',
      '4000',
      '',
      '5000',
      '6000',
      '',
      '7000',
      '8000',
      '9000',
      '',
      '10000',
    ];
    expect(await solveYear2022(1, 1, calories)).toBe('24000');
    expect(await solveYear2022(1, 2, calories)).toBe('45000');
    expect(await solveYear2022(2, 1, ['A Y', 'B X', 'C Z'])).toBe('15');
    expect(await solveYear2022(2, 2, ['A Y', 'B X', 'C Z'])).toBe('12');
  });

  it('solves rucksacks and assignment ranges', async () => {
    const rucksacks = [
      'vJrwpWtwJgWrhcsFMMfFFhFp',
      'jqHRNqRjqzjGDLGLrsFMfFZSrLrFZsSL',
      'PmmdzqPrVvPwwTWBwg',
      'wMqvLMZHhHMvwLHjbvcjnnSBnvTQFn',
      'ttgJtRGJQctTZtZT',
      'CrZsJsPPZsGzwwsLwLmpwMDw',
    ];
    const ranges = [
      '2-4,6-8',
      '2-3,4-5',
      '5-7,7-9',
      '2-8,3-7',
      '6-6,4-6',
      '2-6,4-8',
    ];
    expect(await solveYear2022(3, 1, rucksacks)).toBe('157');
    expect(await solveYear2022(3, 2, rucksacks)).toBe('70');
    expect(await solveYear2022(4, 1, ranges)).toBe('2');
    expect(await solveYear2022(4, 2, ranges)).toBe('4');
  });

  it('preserves crate and marker outputs', async () => {
    expect(await solveYear2022(5, 1, crates)).toBe('CMZ');
    expect(await solveYear2022(5, 2, crates)).toBe('MCD');
    expect(await solveYear2022(6, 1, ['mjqjpqmgbljsphdztnvjfqwrcgsmlb'])).toBe(
      '7',
    );
    expect(await solveYear2022(6, 2, ['mjqjpqmgbljsphdztnvjfqwrcgsmlb'])).toBe(
      '19',
    );
  });

  it('solves filesystem and tree-grid samples', async () => {
    expect(await solveYear2022(7, 1, filesystem)).toBe('95437');
    expect(await solveYear2022(7, 2, filesystem)).toBe('24933642');
    const trees = ['30373', '25512', '65332', '33549', '35390'];
    expect(await solveYear2022(8, 1, trees)).toBe('21');
    expect(await solveYear2022(8, 2, trees)).toBe('8');
  });

  it('solves rope and hill-climbing samples', async () => {
    const rope = ['R 4', 'U 4', 'L 3', 'D 1', 'R 4', 'D 1', 'L 5', 'R 2'];
    expect(await solveYear2022(9, 1, rope)).toBe('13');
    expect(await solveYear2022(9, 2, rope)).toBe('1');
    expect(await solveYear2022(12, 1, hills)).toBe('31');
    expect(await solveYear2022(12, 2, hills)).toBe('29');
  });

  it('solves monkey business with exact large-integer arithmetic', async () => {
    expect(await solveYear2022(11, 1, monkeys)).toBe('10605');
    expect(await solveYear2022(11, 2, monkeys)).toBe('2713310158');
  });

  it('returns the CRT grid and leaves legacy stubs undefined', async () => {
    const shortProgram = ['noop', 'addx 3', 'addx -5'];
    expect(await solveYear2022(10, 1, shortProgram)).toBe('0');
    expect(await solveYear2022(10, 2, shortProgram)).toBe('#####\r\n');
    expect(await solveYear2022(13, 1, [])).toBeUndefined();
  });
});
