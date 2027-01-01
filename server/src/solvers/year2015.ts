function parseDimension(value: string): number {
  const dimension = Number(value);
  if (!Number.isInteger(dimension)) {
    throw new Error(`Invalid dimension: ${value}`);
  }
  return dimension;
}

function floorAfterMoves(moves: string): number {
  let floor = 0;
  for (const move of moves) {
    if (move === '(') floor++;
    if (move === ')') floor--;
  }
  return floor;
}

function basementPosition(moves: string): number {
  let floor = 0;
  for (let index = 0; index < moves.length; index++) {
    if (moves[index] === '(') floor++;
    if (moves[index] === ')') floor--;
    if (floor === -1) return index + 1;
  }
  return 0;
}

function wrappingPaper(input: string[]): number {
  let total = 0;
  for (const line of input) {
    const [aText, bText, cText] = line.split('x');
    const a = parseDimension(aText);
    const b = parseDimension(bText);
    const c = parseDimension(cText);
    const sides = [a * b, b * c, c * a];
    total += 2 * (sides[0] + sides[1] + sides[2]) + Math.min(...sides);
  }
  return total;
}

function ribbon(input: string[]): number {
  let total = 0;
  for (const line of input) {
    const [aText, bText, cText] = line.split('x');
    const dimensions = [
      parseDimension(aText),
      parseDimension(bText),
      parseDimension(cText),
    ];
    const [smallest, nextSmallest] = [...dimensions].sort((a, b) => a - b);
    total +=
      2 * (smallest + nextSmallest) +
      dimensions[0] * dimensions[1] * dimensions[2];
  }
  return total;
}

type Point = { x: number; y: number };

function move(point: Point, direction: string): Point {
  switch (direction) {
    case '<':
      return { x: point.x - 1, y: point.y };
    case '>':
      return { x: point.x + 1, y: point.y };
    case 'v':
      return { x: point.x, y: point.y - 1 };
    case '^':
      return { x: point.x, y: point.y + 1 };
    default:
      return point;
  }
}

function deliveredHouses(moves: string): number {
  let current = { x: 0, y: 0 };
  const visited = new Set(['0,0']);
  for (const direction of moves) {
    current = move(current, direction);
    visited.add(`${current.x},${current.y}`);
  }
  return visited.size;
}

function deliveredWithRobot(moves: string): number {
  let santa = { x: 0, y: 0 };
  let robot = { x: 0, y: 0 };
  const visited = new Set(['0,0']);
  for (let index = 0; index < moves.length; index++) {
    if (index % 2 === 0) {
      santa = move(santa, moves[index]);
      visited.add(`${santa.x},${santa.y}`);
    } else {
      robot = move(robot, moves[index]);
      visited.add(`${robot.x},${robot.y}`);
    }
  }
  return visited.size;
}

export function solveYear2015(
  day: number,
  part: number,
  input: string[],
): string | undefined {
  if (day === 1 && part === 1) return String(floorAfterMoves(input[0]));
  if (day === 1 && part === 2) return String(basementPosition(input[0]));
  if (day === 2 && part === 1) return String(wrappingPaper(input));
  if (day === 2 && part === 2) return String(ribbon(input));
  if (day === 3 && part === 1) return String(deliveredHouses(input[0]));
  if (day === 3 && part === 2) return String(deliveredWithRobot(input[0]));
  return undefined;
}
