type Point = { x: number; y: number };

function parseDirections(
  line: string,
): Array<{ turn: string; distance: number }> {
  return line.split(',').map((instruction) => {
    const match = instruction.trim().match(/^([LR])([+-]?\d+)$/);
    if (!match) throw new Error(`Invalid direction: ${instruction}`);
    return { turn: match[1], distance: Number(match[2]) };
  });
}

function distance(point: Point): number {
  return Math.abs(point.x) + Math.abs(point.y);
}

function followDirections(
  instructions: Array<{ turn: string; distance: number }>,
): Point {
  const directions = [
    { x: 0, y: 1 },
    { x: 1, y: 0 },
    { x: 0, y: -1 },
    { x: -1, y: 0 },
  ];
  let heading = 0;
  let point = { x: 0, y: 0 };
  for (const instruction of instructions) {
    heading = (heading + (instruction.turn === 'R' ? 1 : 3)) % 4;
    point = {
      x: point.x + directions[heading].x * instruction.distance,
      y: point.y + directions[heading].y * instruction.distance,
    };
  }
  return point;
}

function firstRepeatedPoint(
  instructions: Array<{ turn: string; distance: number }>,
): Point {
  const directions = [
    { x: 0, y: 1 },
    { x: 1, y: 0 },
    { x: 0, y: -1 },
    { x: -1, y: 0 },
  ];
  const visited = new Set(['0,0']);
  let heading = 0;
  let point = { x: 0, y: 0 };
  for (const instruction of instructions) {
    heading = (heading + (instruction.turn === 'R' ? 1 : 3)) % 4;
    const direction = directions[heading];
    const increment = Math.sign(instruction.distance);
    for (let step = 0; step < Math.abs(instruction.distance); step++) {
      point = {
        x: point.x + direction.x * increment,
        y: point.y + direction.y * increment,
      };
      const key = `${point.x},${point.y}`;
      if (visited.has(key)) return point;
      visited.add(key);
    }
  }
  return { x: 0, y: 0 };
}

function followKeypad(
  input: string[],
  keypad: Map<string, string>,
  initial: Point,
): string {
  let point = initial;
  const code: string[] = [];
  for (const line of input) {
    for (const direction of line) {
      const candidate = {
        x: point.x + (direction === 'R' ? 1 : direction === 'L' ? -1 : 0),
        y: point.y + (direction === 'U' ? 1 : direction === 'D' ? -1 : 0),
      };
      if (keypad.has(`${candidate.x},${candidate.y}`)) point = candidate;
    }
    code.push(keypad.get(`${point.x},${point.y}`)!);
  }
  return code.join('');
}

export function solveYear2016(
  day: number,
  part: number,
  input: string[],
): string | undefined {
  if (day === 1 && (part === 1 || part === 2)) {
    const instructions = parseDirections(input[0]);
    const end =
      part === 1
        ? followDirections(instructions)
        : firstRepeatedPoint(instructions);
    return String(distance(end));
  }

  if (day === 2 && part === 1) {
    const keypad = new Map<string, string>();
    for (let number = 1; number <= 9; number++) {
      const x = ((number - 1) % 3) - 1;
      const y = 1 - Math.floor((number - 1) / 3);
      keypad.set(`${x},${y}`, String(number));
    }
    const code = followKeypad(input, keypad, { x: 0, y: 0 });
    const numericCode = Number(code);
    if (
      code.length === 0 ||
      !Number.isInteger(numericCode) ||
      numericCode < -2147483648 ||
      numericCode > 2147483647
    ) {
      throw new Error(`Invalid keypad code: ${code}`);
    }
    return String(numericCode);
  }

  if (day === 2 && part === 2) {
    const keypad = new Map<string, string>([
      ['0,0', '5'],
      ['1,0', '6'],
      ['2,0', '7'],
      ['3,0', '8'],
      ['4,0', '9'],
      ['1,1', '2'],
      ['2,1', '3'],
      ['3,1', '4'],
      ['2,2', '1'],
      ['1,-1', 'A'],
      ['2,-1', 'B'],
      ['3,-1', 'C'],
      ['2,-2', 'D'],
    ]);
    return followKeypad(input, keypad, { x: 0, y: 0 });
  }

  return undefined;
}
