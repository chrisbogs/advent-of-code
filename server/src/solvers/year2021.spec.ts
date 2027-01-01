import { solveYear2021 } from './year2021';

describe('solveYear2021', () => {
  it('counts measurement increases', () => {
    const input = [
      '199',
      '200',
      '208',
      '210',
      '200',
      '207',
      '240',
      '269',
      '260',
      '263',
    ];
    expect(solveYear2021(1, 1, input)).toBe('7');
    expect(solveYear2021(1, 2, input)).toBe('5');
  });

  it('moves the submarine in both modes', () => {
    const input = [
      'forward 5',
      'down 5',
      'forward 8',
      'up 3',
      'down 8',
      'forward 2',
    ];
    expect(solveYear2021(2, 1, input)).toBe('150');
    expect(solveYear2021(2, 2, input)).toBe('900');
  });

  it('calculates diagnostic and life-support ratings', () => {
    const input = [
      '00100',
      '11110',
      '10110',
      '10111',
      '10101',
      '01111',
      '00111',
      '11100',
      '10000',
      '11001',
      '00010',
      '01010',
    ];
    expect(solveYear2021(3, 1, input)).toBe('198');
    expect(solveYear2021(3, 2, input)).toBe('230');
  });

  it('simulates fish', () => {
    expect(solveYear2021(6, 1, ['3,4,3,1,2'])).toBe('5934');
  });

  it('decodes and counts submarine syntax', () => {
    const input = [
      '[({(<(())[]>[[{[]{<()<>>',
      '[(()[<>])]({[<{<<[]>>(',
      '{([(<{}[<>[]}>{[]{[(<()>',
    ];
    expect(solveYear2021(10, 1, input)).toBe('1197');
  });
});
