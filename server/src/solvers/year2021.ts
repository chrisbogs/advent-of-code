function parseInts(input: string[]): number[] {
  return input.map(Number);
}

function countIncreases(values: number[], window = 1): number {
  if (window > 1 && values.length < window) return 0;
  let count = 0;
  for (let i = window; i < values.length; i++) {
    const previous = values.slice(i - window, i).reduce((a, b) => a + b, 0);
    const current = values
      .slice(i - window + 1, i + 1)
      .reduce((a, b) => a + b, 0);
    if (current > previous) count++;
  }
  return count;
}

function diagnostic(input: string[]): { power: number; lifeSupport: number } {
  const length = input[0]?.length ?? 0;
  let gamma = '';
  for (let position = 0; position < length; position++) {
    let zero = 0;
    let one = 0;
    for (const line of input) {
      if (line[position] === '0') zero++;
      else one++;
    }
    gamma += zero > one ? '0' : '1';
  }
  const epsilon = [...gamma].map((bit) => (bit === '0' ? '1' : '0')).join('');
  const filter = (least: boolean): number => {
    let candidates = [...input];
    for (
      let position = 0;
      position < length && candidates.length > 1;
      position++
    ) {
      let zero = 0;
      let one = 0;
      for (const line of candidates) {
        if (line[position] === '0') zero++;
        else one++;
      }
      const common: '0' | '1' = least
        ? one < zero
          ? '1'
          : '0'
        : zero > one
          ? '0'
          : '1';
      candidates = candidates.filter((line) => line[position] === common);
    }
    return candidates.length === 1 ? parseInt(candidates[0], 2) : 0;
  };
  return {
    power: parseInt(gamma, 2) * parseInt(epsilon, 2),
    lifeSupport: filter(false) * filter(true),
  };
}

function bingo(input: string[], firstWinnerOnly: boolean): string {
  const numbers = input[0].split(',').map(Number);
  const cards: number[][][] = [];
  let card: number[][] = [];
  for (const line of [...input.slice(1), '']) {
    if (line.trim() === '') {
      if (card.length) cards.push(card);
      card = [];
    } else {
      card.push(line.trim().split(/\s+/).map(Number));
    }
  }

  const marked: boolean[][][] = cards.map(() =>
    Array.from({ length: 5 }, (): boolean[] => Array<boolean>(5).fill(false)),
  );
  const done = cards.map(() => false);
  let remaining = cards.length;
  for (const called of numbers) {
    for (let c = 0; c < cards.length; c++) {
      if (done[c]) continue;
      for (let y = 0; y < 5; y++)
        for (let x = 0; x < 5; x++) {
          if (cards[c][y][x] === called) marked[c][y][x] = true;
        }
      const won =
        marked[c].some((line) => line.every(Boolean)) ||
        Array.from({ length: 5 }, (_, x) =>
          marked[c].every((line) => line[x]),
        ).some(Boolean);
      if (won) {
        done[c] = true;
        remaining--;
        const score =
          cards[c].reduce(
            (sum, line, y) =>
              sum +
              line.reduce(
                (rowSum, value, x) => rowSum + (marked[c][y][x] ? 0 : value),
                0,
              ),
            0,
          ) * called;
        if (firstWinnerOnly || remaining === 0) return String(score);
      }
    }
  }
  return 'No winners';
}

function determineSegments(pattern: string[]): Record<number, string> {
  const unique = (value: string): Set<string> => new Set([...value]);
  const one = pattern.find((value) => value.length === 2)!;
  const four = pattern.find((value) => value.length === 4)!;
  const seven = pattern.find((value) => value.length === 3)!;
  const eight = pattern.find((value) => value.length === 7)!;
  const a = [...seven].find((segment) => !unique(one).has(segment))!;
  const three = pattern.find(
    (value) =>
      value.length === 5 &&
      [...one].every((segment) => value.includes(segment)),
  )!;
  const g = [...three].find(
    (segment) =>
      segment !== a && !unique(one).has(segment) && !unique(four).has(segment),
  )!;
  const d = [...three].find(
    (segment) => segment !== a && segment !== g && !unique(one).has(segment),
  )!;
  const b = [...four].find(
    (segment) => segment !== d && !unique(one).has(segment),
  )!;
  const five = pattern.find(
    (value) =>
      value.length === 5 &&
      value.includes(b) &&
      [...three].filter((segment) => !value.includes(segment)).length === 1,
  )!;
  const two = pattern.find(
    (value) => value.length === 5 && value !== three && value !== five,
  )!;
  const zero = pattern.find(
    (value) => value.length === 6 && !value.includes(d),
  )!;
  const nine = pattern.find(
    (value) =>
      value.length === 6 &&
      value !== zero &&
      [...one].every((segment) => value.includes(segment)),
  )!;
  const six = pattern.find(
    (value) => value.length === 6 && value !== zero && value !== nine,
  )!;
  return {
    0: [...zero].sort().join(''),
    1: [...one].sort().join(''),
    2: [...two].sort().join(''),
    3: [...three].sort().join(''),
    4: [...four].sort().join(''),
    5: [...five].sort().join(''),
    6: [...six].sort().join(''),
    7: [...seven].sort().join(''),
    8: [...eight].sort().join(''),
    9: [...nine].sort().join(''),
  };
}

function syntaxScore(input: string[], part: number): number {
  const opens = new Set(['(', '[', '{', '<']);
  const matching: Record<string, string> = {
    ')': '(',
    ']': '[',
    '}': '{',
    '>': '<',
  };
  const closing: Record<string, string> = {
    '(': ')',
    '[': ']',
    '{': '}',
    '<': '>',
  };
  const invalidPoints: Record<string, number> =
    part === 1 ? { ')': 3, ']': 57, '}': 1197, '>': 25137 } : {};
  const completionPoints: Record<string, number> = {
    ')': 1,
    ']': 2,
    '}': 3,
    '>': 4,
  };
  let invalidTotal = 0;
  const completionScores: number[] = [];
  for (const line of input) {
    const stack: string[] = [];
    let corrupted = false;
    for (const char of line) {
      if (opens.has(char)) stack.push(char);
      else if (stack.pop() !== matching[char]) {
        if (part === 1) invalidTotal += invalidPoints[char];
        corrupted = true;
        break;
      }
    }
    if (part === 2 && !corrupted && stack.length) {
      let score = 0;
      for (let i = stack.length - 1; i >= 0; i--) {
        score = score * 5 + completionPoints[closing[stack[i]]];
      }
      completionScores.push(score);
    }
  }
  if (part === 1) return invalidTotal;
  completionScores.sort((a, b) => a - b);
  return completionScores[Math.floor(completionScores.length / 2)] ?? 0;
}

export function solveYear2021(
  day: number,
  part: number,
  input: string[],
): string | undefined {
  if (day === 1) {
    const values = parseInts(input);
    return String(countIncreases(values, part === 1 ? 1 : 3));
  }
  if (day === 2) {
    let horizontal = 0;
    let depth = 0;
    let aim = 0;
    for (const line of input) {
      const [direction, amountText] = line.split(' ');
      const amount = Number(amountText);
      if (direction === 'forward') {
        horizontal += amount;
        if (part === 2) depth += aim * amount;
      } else if (direction === 'down') {
        if (part === 1) depth += amount;
        else aim += amount;
      } else if (direction === 'up') {
        if (part === 1) depth -= amount;
        else aim -= amount;
      }
    }
    return String(horizontal * depth);
  }
  if (day === 3) {
    const result = diagnostic(input);
    return String(part === 1 ? result.power : result.lifeSupport);
  }
  if (day === 4) return bingo(input, part === 1);
  if (day === 6) {
    const fish = input[0].split(',').map(Number);
    const buckets: number[] = Array<number>(9).fill(0);
    for (const age of fish) buckets[age]++;
    for (let dayCount = 0; dayCount < (part === 1 ? 80 : 256); dayCount++) {
      const spawning = buckets.shift();
      if (spawning === undefined)
        throw new Error('Lanternfish bucket is missing');
      buckets.push(spawning);
      buckets[6] += spawning;
    }
    return String(buckets.reduce((sum, value) => sum + value, 0));
  }
  if (day === 7) {
    const crabs = input[0].split(',').map(Number);
    const minimum = Math.min(...crabs);
    const maximum = Math.max(...crabs);
    let lowest = Number.MAX_SAFE_INTEGER;
    for (let position = minimum; position < maximum; position++) {
      const fuel = crabs.reduce((sum, crab) => {
        const distance = Math.abs(position - crab);
        return sum + (part === 1 ? distance : (distance * (distance + 1)) / 2);
      }, 0);
      lowest = Math.min(lowest, fuel);
    }
    return String(lowest);
  }
  if (day === 8) {
    const entries = input.map((line) => {
      const [patterns, outputs] = line.split(' | ');
      return { patterns: patterns.split(' '), outputs: outputs.split(' ') };
    });
    if (part === 1) {
      const total = entries.reduce(
        (sum, entry) =>
          sum +
          entry.outputs.filter((value) => [2, 3, 4, 7].includes(value.length))
            .length,
        0,
      );
      return String(total);
    }
    let total = 0;
    for (const entry of entries) {
      const segments = determineSegments(entry.patterns);
      const digitStrings = Object.entries(segments).reduce(
        (map, [digit, value]) => {
          map.set(value, digit);
          return map;
        },
        new Map<string, string>(),
      );
      const actual = entry.outputs
        .map((value) => digitStrings.get([...value].sort().join('')) ?? '-1')
        .join('');
      total += Number(actual);
    }
    return String(total);
  }
  if (day === 9) {
    const height = input.map((line) => [...line].map(Number));
    const rows = height.length;
    const columns = height[0]?.length ?? 0;
    const lows: Array<[number, number]> = [];
    for (let y = 0; y < rows; y++)
      for (let x = 0; x < columns; x++) {
        const neighbors = [
          [x - 1, y],
          [x + 1, y],
          [x, y - 1],
          [x, y + 1],
        ];
        if (
          neighbors.every(
            ([nx, ny]) =>
              nx < 0 ||
              ny < 0 ||
              nx >= columns ||
              ny >= rows ||
              height[ny][nx] > height[y][x],
          )
        )
          lows.push([x, y]);
      }
    if (part === 1) {
      return String(lows.reduce((sum, [x, y]) => sum + height[y][x] + 1, 0));
    }
    const owner: number[][] = Array.from({ length: rows }, (): number[] =>
      Array<number>(columns).fill(-1),
    );
    for (let y = 0; y < rows; y++)
      for (let x = 0; x < columns; x++) {
        if (height[y][x] === 9) continue;
        let cx = x;
        let cy = y;
        const seen = new Set<string>();
        while (true) {
          const key = `${cx},${cy}`;
          if (seen.has(key)) break;
          seen.add(key);
          let nextX = cx;
          let nextY = cy;
          let nextHeight = height[cy][cx];
          for (const [nx, ny] of [
            [cx - 1, cy],
            [cx + 1, cy],
            [cx, cy - 1],
            [cx, cy + 1],
          ]) {
            if (
              nx >= 0 &&
              ny >= 0 &&
              nx < columns &&
              ny < rows &&
              height[ny][nx] < nextHeight
            ) {
              nextX = nx;
              nextY = ny;
              nextHeight = height[ny][nx];
            }
          }
          if (nextX === cx && nextY === cy) break;
          cx = nextX;
          cy = nextY;
        }
        const lowIndex = lows.findIndex(([lx, ly]) => lx === cx && ly === cy);
        owner[y][x] = lowIndex;
      }
    const sizes = lows.map((_, index) =>
      owner.reduce(
        (sum, row) => sum + row.filter((value) => value === index).length,
        0,
      ),
    );
    sizes.sort((a, b) => b - a);
    return String(
      sizes.slice(0, 3).reduce((product, size) => product * size, 1),
    );
  }
  if (day === 10) return String(syntaxScore(input, part));
  return undefined;
}
