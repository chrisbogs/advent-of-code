const digitWords = [
  'zero',
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
];

function calibrationValue(
  line: string,
  recognizeWords: boolean,
): number | undefined {
  const digits: number[] = [];
  for (let index = 0; index < line.length; index++) {
    const character = line[index];
    if (character >= '0' && character <= '9') {
      digits.push(Number(character));
      continue;
    }
    if (recognizeWords) {
      const word = digitWords.find((candidate) =>
        line.startsWith(candidate, index),
      );
      if (word) digits.push(digitWords.indexOf(word));
    }
  }
  return digits.length ? digits[0] * 10 + digits[digits.length - 1] : undefined;
}

function parseGame(
  line: string,
): { id: number; rounds: Map<string, number>[] } | undefined {
  const match = line.match(/^\s*Game\s+(\d+)\s*:\s*(.*)$/);
  if (!match) return undefined;
  const rounds = match[2].split(';').map((round) => {
    const counts = new Map<string, number>();
    for (const draw of round.split(',')) {
      const drawMatch = draw.trim().match(/^(\d+)\s+(\w+)$/);
      if (drawMatch) {
        const color = drawMatch[2].toLowerCase();
        counts.set(color, Number(drawMatch[1]));
      }
    }
    return counts;
  });
  return { id: Number(match[1]), rounds };
}

function solveCubes(input: string[], part: number): number {
  const limits: Record<string, number> = { red: 12, green: 13, blue: 14 };
  let total = 0;
  for (const line of input) {
    const game = parseGame(line);
    if (!game) continue;
    const required = new Map<string, number>();
    for (const round of game.rounds) {
      for (const [color, count] of round) {
        required.set(color, Math.max(required.get(color) ?? 0, count));
      }
    }
    if (part === 1) {
      if (
        [...required].every(([color, count]) => count <= (limits[color] ?? 0))
      )
        total += game.id;
    } else {
      let power = 1;
      for (const count of required.values()) power *= count;
      total += required.size ? power : 0;
    }
  }
  return total;
}

type PartNumber = { value: number; row: number; start: number; end: number };

function schematicNumbers(input: string[]): PartNumber[] {
  const numbers: PartNumber[] = [];
  for (let row = 0; row < input.length; row++) {
    const expression = /\d+/g;
    for (const match of input[row].matchAll(expression)) {
      const start = match.index ?? 0;
      numbers.push({
        value: Number(match[0]),
        row,
        start,
        end: start + match[0].length - 1,
      });
    }
  }
  return numbers;
}

function adjacent(number: PartNumber, row: number, column: number): boolean {
  return (
    Math.abs(number.row - row) <= 1 &&
    number.start <= column + 1 &&
    number.end >= column - 1
  );
}

function solveSchematic(input: string[], part: number): number {
  const numbers = schematicNumbers(input);
  if (part === 1) {
    return numbers
      .filter((number) => {
        for (
          let row = Math.max(0, number.row - 1);
          row <= Math.min(input.length - 1, number.row + 1);
          row++
        ) {
          const line = input[row];
          for (
            let column = Math.max(0, number.start - 1);
            column <= Math.min(line.length - 1, number.end + 1);
            column++
          ) {
            const character = line[column];
            if (character !== '.' && !(character >= '0' && character <= '9'))
              return true;
          }
        }
        return false;
      })
      .reduce((sum, number) => sum + number.value, 0);
  }

  let total = 0;
  for (let row = 0; row < input.length; row++) {
    for (let column = 0; column < input[row].length; column++) {
      if (input[row][column] !== '*') continue;
      const touching = numbers.filter((number) =>
        adjacent(number, row, column),
      );
      if (touching.length === 2) total += touching[0].value * touching[1].value;
    }
  }
  return total;
}

function matchingNumberCount(line: string): number {
  const separator = line.indexOf(':');
  if (separator < 0) return 0;
  const numbers = line.slice(separator + 1);
  const [winningText, mineText] = numbers.split('|');
  if (mineText === undefined) return 0;
  const winning = new Set(winningText.match(/\d+/g) ?? []);
  return (mineText.match(/\d+/g) ?? []).filter((number) => winning.has(number))
    .length;
}

function scratchcardPoints(input: string[]): number {
  return input.reduce((sum, line) => {
    const matches = matchingNumberCount(line);
    return sum + (matches ? 2 ** (matches - 1) : 0);
  }, 0);
}

function scratchcardCount(input: string[]): number {
  const matches = input.map(matchingNumberCount);
  const copies = Array.from({ length: input.length }, () => 1);
  for (let index = 0; index < matches.length; index++) {
    for (
      let offset = 1;
      offset <= matches[index] && index + offset < copies.length;
      offset++
    ) {
      copies[index + offset] += copies[index];
    }
  }
  return copies.reduce((sum, count) => sum + count, 0);
}

export async function solveYear2023(
  day: number,
  part: number,
  input: string[],
): Promise<string | undefined> {
  await Promise.resolve();
  if (part !== 1 && part !== 2) return undefined;
  switch (day) {
    case 1: {
      const result = input.reduce(
        (sum, line) => sum + (calibrationValue(line, part === 2) ?? 0),
        0,
      );
      return String(result);
    }
    case 2:
      return String(solveCubes(input, part));
    case 3:
      return String(solveSchematic(input, part));
    case 4:
      return String(
        part === 1 ? scratchcardPoints(input) : scratchcardCount(input),
      );
    default:
      return undefined;
  }
}
