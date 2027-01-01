function parsePasswords(input: string[]): Array<{
  character: string;
  first: number;
  second: number;
  password: string;
}> {
  return input.map((line) => {
    const match = /^(\d+)-(\d+) ([^:]): (.*)$/.exec(line);
    if (!match) throw new Error('Invalid password rule');
    return {
      first: Number(match[1]),
      second: Number(match[2]),
      character: match[3],
      password: match[4],
    };
  });
}

function countTrees(input: string[], right: number, down: number): number {
  let x = 0;
  let trees = 0;
  const width = input[0]?.length ?? 0;
  for (let y = 0; y < input.length; y += down) {
    if (input[y][x % width] === '#') trees++;
    x += right;
  }
  return trees;
}

function passportInput(input: string[]): string[][] {
  const passports: string[][] = [];
  let current: string[] = [];
  for (const line of input) {
    if (line === '') {
      passports.push(current);
      current = [];
    } else current.push(...line.trim().split(/\s+/));
  }
  passports.push(current);
  return passports;
}

function validPassport(fields: string[], validateValues: boolean): boolean {
  const values = new Map<string, string>();
  for (const field of fields) {
    const [key, value] = field.split(':');
    values.set(key, value);
  }
  if (
    !['byr', 'iyr', 'eyr', 'hgt', 'hcl', 'ecl', 'pid'].every((key) =>
      values.has(key),
    )
  )
    return false;
  if (!validateValues) return true;
  const byr = Number(values.get('byr'));
  const iyr = Number(values.get('iyr'));
  const eyr = Number(values.get('eyr'));
  if (!/^\d{4}$/.test(values.get('byr') ?? '') || byr < 1920 || byr > 2002)
    return false;
  if (!/^\d{4}$/.test(values.get('iyr') ?? '') || iyr < 2010 || iyr > 2020)
    return false;
  if (!/^\d{4}$/.test(values.get('eyr') ?? '') || eyr < 2020 || eyr > 2030)
    return false;
  const height = /^(\d+)(cm|in)$/.exec(values.get('hgt') ?? '');
  if (!height) return false;
  const h = Number(height[1]);
  if (height[2] === 'cm' ? h < 150 || h > 193 : h < 59 || h > 76) return false;
  if (!/^#[0-9a-f]{6}$/.test(values.get('hcl') ?? '')) return false;
  if (
    !['amb', 'blu', 'brn', 'gry', 'grn', 'hzl', 'oth'].includes(
      values.get('ecl') ?? '',
    )
  )
    return false;
  return /^\d{9}$/.test(values.get('pid') ?? '');
}

export function solveYear2020(
  day: number,
  part: number,
  input: string[],
): string | undefined {
  if (day === 1) {
    const numbers = input.map(Number).filter((value) => value <= 2020);
    if (part === 1) {
      for (let i = 0; i < numbers.length; i++)
        for (let j = i + 1; j < numbers.length; j++) {
          if (numbers[i] + numbers[j] === 2020)
            return String(numbers[i] * numbers[j]);
        }
    }
    if (part === 2) {
      for (let i = 0; i < numbers.length; i++)
        for (let j = i + 1; j < numbers.length; j++)
          for (let k = j + 1; k < numbers.length; k++) {
            if (numbers[i] + numbers[j] + numbers[k] === 2020)
              return String(numbers[i] * numbers[j] * numbers[k]);
          }
    }
  }
  if (day === 2) {
    const passwords = parsePasswords(input);
    let count = 0;
    for (const rule of passwords) {
      if (part === 1) {
        const occurrences = [...rule.password].filter(
          (c) => c === rule.character,
        ).length;
        if (occurrences >= rule.first && occurrences <= rule.second) count++;
      } else {
        const first = rule.password[rule.first - 1] === rule.character;
        const second = rule.password[rule.second - 1] === rule.character;
        if (first !== second) count++;
      }
    }
    return String(count);
  }
  if (day === 3) {
    if (part === 1) return String(countTrees(input, 3, 1));
    const slopes = [
      [1, 1],
      [3, 1],
      [5, 1],
      [7, 1],
      [1, 2],
    ] as const;
    const result = slopes.reduce(
      (product, [right, down]) => product * countTrees(input, right, down),
      1,
    );
    return String(result);
  }
  if (day === 4) {
    return String(
      passportInput(input).filter((fields) => validPassport(fields, true))
        .length,
    );
  }
  if (day === 5) {
    const seatIds = input.map((pass) => {
      let rowMin = 0;
      let rowMax = 127;
      for (const c of pass.slice(0, 7)) {
        const middle = Math.floor((rowMin + rowMax) / 2);
        if (c === 'F') rowMax = middle;
        else rowMin = middle + 1;
      }
      let columnMin = 0;
      let columnMax = 7;
      for (const c of pass.slice(7)) {
        const middle = Math.floor((columnMin + columnMax) / 2);
        if (c === 'L') columnMax = middle;
        else columnMin = middle + 1;
      }
      return rowMin * 8 + columnMin;
    });
    if (part === 1) return String(Math.max(...seatIds));
    const present = new Set(seatIds);
    for (
      let seat = Math.min(...seatIds);
      seat <= Math.max(...seatIds);
      seat++
    ) {
      if (!present.has(seat) && present.has(seat - 1) && present.has(seat + 1))
        return String(seat);
    }
  }
  if (day === 6) {
    const groups: string[][] = [];
    let group: string[] = [];
    for (const line of input) {
      if (line === '') {
        groups.push(group);
        group = [];
      } else group.push(line);
    }
    groups.push(group);
    if (part === 1)
      return String(
        groups.reduce(
          (sum, current) => sum + new Set(current.join('').split('')).size,
          0,
        ),
      );
    return String(
      groups.reduce((sum, current) => {
        const unique = new Set(current.join('').split(''));
        return (
          sum +
          [...unique].filter((answer) =>
            current.every((person) => person.includes(answer)),
          ).length
        );
      }, 0),
    );
  }
  return undefined;
}
