type Monkey = {
  items: bigint[];
  operator: '+' | '*';
  operand: bigint | null;
  divisor: bigint;
  ifTrue: number;
  ifFalse: number;
  inspections: number;
};

function numberGroups(input: string[]): number[][] {
  const groups: number[][] = [];
  let current: number[] = [];
  for (const line of input) {
    if (line.trim() === '') {
      if (current.length) groups.push(current);
      current = [];
    } else {
      current.push(Number(line.trim()));
    }
  }
  if (current.length) groups.push(current);
  return groups;
}

function scoreRound(opponent: string, player: string): number {
  const shapeScore: Record<string, number> = { X: 1, Y: 2, Z: 3 };
  const opponentShape: Record<string, number> = { A: 0, B: 1, C: 2 };
  const playerShape: Record<string, number> = { X: 0, Y: 1, Z: 2 };
  const shape = playerShape[player];
  const difference = (shape - opponentShape[opponent] + 3) % 3;
  return shapeScore[player] + (difference === 0 ? 3 : difference === 1 ? 6 : 0);
}

function priority(item: string): number {
  const code = item.charCodeAt(0);
  return code >= 97 ? code - 96 : code - 38;
}

function parseCrates(input: string[]): {
  stacks: string[][];
  moves: number[][];
} {
  const divider = input.findIndex((line) => line.trim() === '');
  const stackLines = input.slice(0, divider);
  const labels = stackLines.pop() ?? '';
  const stackCount = Math.max(
    ...Array.from(labels.matchAll(/\d+/g), (match) => Number(match[0])),
  );
  const stacks = Array.from({ length: stackCount }, () => [] as string[]);

  for (const line of stackLines.reverse()) {
    for (let stack = 0; stack < stackCount; stack++) {
      const crate = line[1 + stack * 4];
      if (crate && crate !== ' ') stacks[stack].push(crate);
    }
  }

  const moves = input
    .slice(divider + 1)
    .filter(Boolean)
    .map((line) => {
      const values = line.match(/\d+/g)?.map(Number) ?? [];
      return values;
    });
  return { stacks, moves };
}

function markerPosition(stream: string, width: number): number {
  for (let end = width; end <= stream.length; end++) {
    if (new Set(stream.slice(end - width, end)).size === width) return end;
  }
  return 0;
}

type Directory = {
  parent?: Directory;
  directories: Map<string, Directory>;
  files: number[];
};

function directorySizes(input: string[]): number[] {
  const root: Directory = { directories: new Map(), files: [] };
  let current = root;
  for (const line of input) {
    if (line.startsWith('$ cd ')) {
      const name = line.slice(5);
      if (name === '/') current = root;
      else if (name === '..') current = current.parent ?? current;
      else {
        let child = current.directories.get(name);
        if (!child) {
          child = { parent: current, directories: new Map(), files: [] };
          current.directories.set(name, child);
        }
        current = child;
      }
    } else if (/^\d+\s/.test(line)) {
      const size = Number(line.split(/\s+/, 1)[0]);
      current.files.push(size);
    }
  }

  const sizes: number[] = [];
  const sizeOf = (directory: Directory): number => {
    const size =
      directory.files.reduce((sum, fileSize) => sum + fileSize, 0) +
      [...directory.directories.values()].reduce(
        (sum, child) => sum + sizeOf(child),
        0,
      );
    sizes.push(size);
    return size;
  };
  sizeOf(root);
  return sizes;
}

function parseGrid(input: string[]): number[][] {
  return input.map((line) => [...line].map(Number));
}

function treeVisible(grid: number[][], row: number, column: number): boolean {
  const height = grid[row][column];
  return (
    grid[row].slice(0, column).every((tree) => tree < height) ||
    grid[row].slice(column + 1).every((tree) => tree < height) ||
    grid.slice(0, row).every((line) => line[column] < height) ||
    grid.slice(row + 1).every((line) => line[column] < height)
  );
}

function scenicScore(grid: number[][], row: number, column: number): number {
  const height = grid[row][column];
  const directions = [
    grid[row].slice(0, column).reverse(),
    grid[row].slice(column + 1),
    grid
      .slice(0, row)
      .map((line) => line[column])
      .reverse(),
    grid.slice(row + 1).map((line) => line[column]),
  ];
  return directions
    .map((trees) => {
      let distance = 0;
      for (const tree of trees) {
        distance++;
        if (tree >= height) break;
      }
      return distance;
    })
    .reduce((score, distance) => score * distance, 1);
}

function ropeVisited(input: string[], knotCount: number): number {
  const knots = Array.from({ length: knotCount }, () => ({ x: 0, y: 0 }));
  const visited = new Set<string>(['0,0']);
  const delta: Record<string, [number, number]> = {
    R: [1, 0],
    L: [-1, 0],
    U: [0, 1],
    D: [0, -1],
  };
  for (const line of input) {
    const [direction, countText] = line.trim().split(/\s+/);
    const [dx, dy] = delta[direction];
    for (let step = 0; step < Number(countText); step++) {
      knots[0].x += dx;
      knots[0].y += dy;
      for (let index = 1; index < knots.length; index++) {
        const previous = knots[index - 1];
        const knot = knots[index];
        const xDistance = previous.x - knot.x;
        const yDistance = previous.y - knot.y;
        if (Math.max(Math.abs(xDistance), Math.abs(yDistance)) > 1) {
          knot.x += Math.sign(xDistance);
          knot.y += Math.sign(yDistance);
        }
      }
      const tail = knots[knots.length - 1];
      visited.add(`${tail.x},${tail.y}`);
    }
  }
  return visited.size;
}

function executeCpu(input: string[]): { signal: number; screen: string } {
  let cycle = 0;
  let register = 1;
  let signal = 0;
  const pixels: string[] = [];
  const drawCycle = () => {
    cycle++;
    const position = (cycle - 1) % 40;
    pixels.push(Math.abs(position - register) <= 1 ? '#' : '.');
    if ([20, 60, 100, 140, 180, 220].includes(cycle))
      signal += cycle * register;
  };
  for (const line of input) {
    const instruction = line.trim().split(/\s+/);
    if (instruction[0] === 'noop') drawCycle();
    else if (instruction[0] === 'addx') {
      drawCycle();
      drawCycle();
      register += Number(instruction[1]);
    }
  }
  const rows: string[] = [];
  for (let index = 0; index < pixels.length; index += 40) {
    rows.push(pixels.slice(index, index + 40).join(''));
  }
  return { signal, screen: rows.length ? `${rows.join('\r\n')}\r\n` : '' };
}

function parseMonkeys(input: string[]): Monkey[] {
  const blocks: string[][] = [];
  let block: string[] = [];
  for (const line of input) {
    if (!line.trim()) {
      if (block.length) blocks.push(block);
      block = [];
    } else block.push(line.trim());
  }
  if (block.length) blocks.push(block);
  return blocks.map((lines) => {
    const items = lines[1]
      .split(':')[1]
      .split(',')
      .map((item) => BigInt(item.trim()));
    const operation = lines[2].split('=').pop()!.trim().split(/\s+/);
    const divisor = BigInt(lines[3].match(/\d+/)![0]);
    return {
      items,
      operator: operation[1] as '+' | '*',
      operand: operation[2] === 'old' ? null : BigInt(operation[2]),
      divisor,
      ifTrue: Number(lines[4].match(/\d+/)![0]),
      ifFalse: Number(lines[5].match(/\d+/)![0]),
      inspections: 0,
    };
  });
}

function monkeyBusiness(
  input: string[],
  rounds: number,
  relief: boolean,
): string {
  const monkeys = parseMonkeys(input);
  const modulus = monkeys.reduce(
    (product, monkey) => product * monkey.divisor,
    1n,
  );
  for (let round = 0; round < rounds; round++) {
    for (const monkey of monkeys) {
      const items = monkey.items;
      monkey.items = [];
      for (const item of items) {
        monkey.inspections++;
        const operand = monkey.operand ?? item;
        let worry = monkey.operator === '+' ? item + operand : item * operand;
        worry = relief ? worry / 3n : worry % modulus;
        const destination =
          worry % monkey.divisor === 0n ? monkey.ifTrue : monkey.ifFalse;
        monkeys[destination].items.push(worry);
      }
    }
  }
  const inspections = monkeys
    .map((monkey) => monkey.inspections)
    .sort((a, b) => b - a);
  return String(inspections[0] * inspections[1]);
}

function hillDistance(input: string[], fromAllLowPoints: boolean): number {
  const rows = input.map((line) => [...line]);
  let start: [number, number] = [0, 0];
  let end: [number, number] = [0, 0];
  const starts: [number, number][] = [];
  for (let row = 0; row < rows.length; row++) {
    for (let column = 0; column < rows[row].length; column++) {
      if (rows[row][column] === 'S') {
        start = [row, column];
        rows[row][column] = 'a';
      }
      if (rows[row][column] === 'E') {
        end = [row, column];
        rows[row][column] = 'z';
      }
      if (rows[row][column] === 'a') starts.push([row, column]);
    }
  }
  if (!fromAllLowPoints) starts.splice(0, starts.length, start);

  const queue: [number, number, number][] = starts.map(([row, column]) => [
    row,
    column,
    0,
  ]);
  const visited = new Set(starts.map(([row, column]) => `${row},${column}`));
  const directions = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];
  for (let head = 0; head < queue.length; head++) {
    const [row, column, distance] = queue[head];
    if (row === end[0] && column === end[1]) return distance;
    for (const [dr, dc] of directions) {
      const nextRow = row + dr;
      const nextColumn = column + dc;
      const key = `${nextRow},${nextColumn}`;
      if (
        nextRow >= 0 &&
        nextRow < rows.length &&
        nextColumn >= 0 &&
        nextColumn < rows[nextRow].length &&
        !visited.has(key) &&
        rows[nextRow][nextColumn].charCodeAt(0) <=
          rows[row][column].charCodeAt(0) + 1
      ) {
        visited.add(key);
        queue.push([nextRow, nextColumn, distance + 1]);
      }
    }
  }
  return 0;
}

export async function solveYear2022(
  day: number,
  part: number,
  input: string[],
): Promise<string | undefined> {
  await Promise.resolve();
  if (part !== 1 && part !== 2) return undefined;

  switch (day) {
    case 1: {
      const groups = numberGroups(input);
      const totals = groups.map((group) =>
        group.reduce((sum, value) => sum + value, 0),
      );
      return String(
        part === 1
          ? Math.max(...totals)
          : totals
              .sort((a, b) => b - a)
              .slice(0, 3)
              .reduce((sum, total) => sum + total, 0),
      );
    }
    case 2: {
      const total = input.reduce((sum, line) => {
        const [opponent, instruction] = line.trim().split(/\s+/);
        if (part === 1) return sum + scoreRound(opponent, instruction);
        const pick =
          instruction === 'Y'
            ? ({ A: 'X', B: 'Y', C: 'Z' } as Record<string, string>)[opponent]
            : instruction === 'X'
              ? ({ A: 'Z', B: 'X', C: 'Y' } as Record<string, string>)[opponent]
              : ({ A: 'Y', B: 'Z', C: 'X' } as Record<string, string>)[
                  opponent
                ];
        return sum + scoreRound(opponent, pick);
      }, 0);
      return String(total);
    }
    case 3: {
      let total = 0;
      if (part === 1) {
        for (const line of input) {
          const midpoint = Math.floor(line.length / 2);
          const left = line.slice(0, midpoint);
          const right = new Set(line.slice(midpoint));
          const shared = [...left].find((item) => right.has(item));
          if (shared) total += priority(shared);
        }
      } else {
        for (let index = 0; index + 2 < input.length; index += 3) {
          const second = new Set(input[index + 1]);
          const third = new Set(input[index + 2]);
          const shared = [...input[index]].find(
            (item) => second.has(item) && third.has(item),
          );
          if (shared) total += priority(shared);
        }
      }
      return String(total);
    }
    case 4: {
      let total = 0;
      for (const line of input) {
        const [first, second] = line
          .split(',')
          .map((range) => range.split('-').map(Number));
        const [a, b] = first;
        const [c, d] = second;
        if (
          part === 1
            ? (a <= c && b >= d) || (c <= a && d >= b)
            : a <= d && c <= b
        )
          total++;
      }
      return String(total);
    }
    case 5: {
      const { stacks, moves } = parseCrates(input);
      for (const [count, source, destination] of moves) {
        const crates = stacks[source - 1].splice(-count);
        stacks[destination - 1].push(
          ...(part === 1 ? crates.reverse() : crates),
        );
      }
      return stacks.map((stack) => stack.at(-1) ?? '').join('');
    }
    case 6:
      return String(markerPosition(input[0] ?? '', part === 1 ? 4 : 14));
    case 7: {
      const sizes = directorySizes(input);
      if (part === 1)
        return String(
          sizes
            .filter((size) => size <= 100000)
            .reduce((sum, size) => sum + size, 0),
        );
      const rootSize = sizes[sizes.length - 1] ?? 0;
      const needed = 30000000 - (70000000 - rootSize);
      return String(
        needed <= 0 ? 0 : Math.min(...sizes.filter((size) => size >= needed)),
      );
    }
    case 8: {
      const grid = parseGrid(input);
      let result = 0;
      for (let row = 0; row < grid.length; row++) {
        for (let column = 0; column < grid[row].length; column++) {
          result =
            part === 1
              ? result + Number(treeVisible(grid, row, column))
              : Math.max(result, scenicScore(grid, row, column));
        }
      }
      return String(result);
    }
    case 9:
      return String(ropeVisited(input, part === 1 ? 2 : 10));
    case 10: {
      const cpu = executeCpu(input);
      return part === 1 ? String(cpu.signal) : cpu.screen;
    }
    case 11:
      return monkeyBusiness(input, part === 1 ? 20 : 10000, part === 1);
    case 12:
      return String(hillDistance(input, part === 2));
    default:
      return undefined;
  }
}
