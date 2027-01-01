function intcode(
  program: string,
  inputs: number[],
): { memory: number[]; output: number[] } {
  const memory = program.split(',').map((value) => Number(value));
  const output: number[] = [];
  let ip = 0;
  let relativeBase = 0;
  const inputIndex = { value: 0 };

  const getMemory = (address: number): number =>
    address < 0
      ? (() => {
          throw new Error(`Invalid memory address${address}`);
        })()
      : (memory[address] ?? 0);
  const setMemory = (address: number, value: number): void => {
    if (address < 0) throw new Error(`Invalid memory address${address}`);
    memory[address] = value;
  };
  const parameter = (
    offset: number,
    mode: number,
    forWrite: boolean,
  ): number => {
    const address = getMemory(ip + offset);
    if (mode === 1) return forWrite ? ip + offset : address;
    if (mode === 2)
      return forWrite
        ? address + relativeBase
        : getMemory(address + relativeBase);
    return forWrite ? address : getMemory(address);
  };

  while (true) {
    const instruction = getMemory(ip);
    const op = instruction % 100;
    const digits = instruction.toString().padStart(5, '0');
    const mode1 = Number(digits[2]);
    const mode2 = Number(digits[1]);
    const mode3 = Number(digits[0]);

    if (op === 99) break;
    if (op === 1) {
      setMemory(
        parameter(3, mode3, true),
        parameter(1, mode1, false) + parameter(2, mode2, false),
      );
      ip += 4;
    } else if (op === 2) {
      setMemory(
        parameter(3, mode3, true),
        parameter(1, mode1, false) * parameter(2, mode2, false),
      );
      ip += 4;
    } else if (op === 3) {
      setMemory(parameter(1, mode1, true), inputs[inputIndex.value++]);
      ip += 2;
    } else if (op === 4) {
      output.push(parameter(1, mode1, false));
      ip += 2;
    } else if (op === 5) {
      if (parameter(1, mode1, false) !== 0) ip = parameter(2, mode2, false);
      else ip += 3;
    } else if (op === 6) {
      if (parameter(1, mode1, false) === 0) ip = parameter(2, mode2, false);
      else ip += 3;
    } else if (op === 7) {
      setMemory(
        parameter(3, mode3, true),
        parameter(1, mode1, false) < parameter(2, mode2, false) ? 1 : 0,
      );
      ip += 4;
    } else if (op === 8) {
      setMemory(
        parameter(3, mode3, true),
        parameter(1, mode1, false) === parameter(2, mode2, false) ? 1 : 0,
      );
      ip += 4;
    } else if (op === 9) {
      relativeBase += parameter(1, mode1, false);
      ip += 2;
    } else {
      throw new Error(`Something went wrong op=${op} ip=${ip}`);
    }
  }
  return { memory, output };
}

function fuel(mass: number): number {
  return Math.floor(mass / 3) - 2;
}

function fuelWithFuel(mass: number): number {
  let total = 0;
  let needed = fuel(mass);
  while (needed > 0) {
    total += needed;
    needed = fuel(needed);
  }
  return total;
}

function permutations(values: number[]): number[][] {
  if (values.length === 0) return [[]];
  const result: number[][] = [];
  values.forEach((value, index) => {
    permutations(values.filter((_, i) => i !== index)).forEach((tail) =>
      result.push([value, ...tail]),
    );
  });
  return result;
}

function traceWire(wire: string[]): Map<string, number> {
  const path = new Map<string, number>();
  let x = 0;
  let y = 0;
  let steps = 0;
  for (const step of wire) {
    const direction = step[0];
    const distance = Number(step.slice(1));
    for (let i = 0; i < distance; i++) {
      if (direction === 'R') x++;
      if (direction === 'L') x--;
      if (direction === 'U') y++;
      if (direction === 'D') y--;
      steps++;
      const key = `${x},${y}`;
      if (!path.has(key)) path.set(key, steps);
    }
  }
  return path;
}

function meets(
  password: string,
  min: number,
  max: number,
  updated: boolean,
): boolean {
  const number = Number(password);
  if (
    password.length !== 6 ||
    number < 100000 ||
    number > 999999 ||
    number < min ||
    number > max
  )
    return false;
  for (let i = 1; i < password.length; i++) {
    if (password[i] < password[i - 1]) return false;
  }
  if (!updated) return /(.)\1/.test(password);
  const groups = password.match(/(.)\1*/g) ?? [];
  return groups.some((group) => group.length === 2);
}

export function solveYear2019(
  day: number,
  part: number,
  input: string[],
): string | undefined {
  if (day === 1) {
    if (part === 1)
      return String(input.reduce((sum, mass) => sum + fuel(Number(mass)), 0));
    if (part === 2)
      return String(
        input.reduce((sum, mass) => sum + fuelWithFuel(Number(mass)), 0),
      );
  }
  if (day === 2) {
    const program = input[0].split(',').map(Number);
    program[1] = 12;
    program[2] = 2;
    if (part === 1) {
      const result = intcode(program.join(','), []);
      return String(result.memory[0]);
    }
    if (part === 2) {
      for (let noun = 0; noun < 100; noun++) {
        for (let verb = 0; verb < 100; verb++) {
          const candidate = input[0].split(',').map(Number);
          candidate[1] = noun;
          candidate[2] = verb;
          const result = intcode(candidate.join(','), []);
          if (result.memory[0] === 19690720) return String(100 * noun + verb);
        }
      }
      return '-1';
    }
  }
  if (day === 3) {
    const first = traceWire(input[0].split(','));
    const second = traceWire(input[1].split(','));
    const crossings: Array<[number, number]> = [];
    for (const [key] of first) {
      if (second.has(key)) {
        const [x, y] = key.split(',').map(Number);
        crossings.push([x, y]);
      }
    }
    if (part === 1)
      return String(
        Math.min(...crossings.map(([x, y]) => Math.abs(x) + Math.abs(y))),
      );
    if (part === 2) {
      let least = Number.MAX_SAFE_INTEGER;
      for (const [key, steps] of first) {
        if (second.has(key)) least = Math.min(least, steps + second.get(key)!);
      }
      return String(least);
    }
  }
  if (day === 4) {
    const [min, max] = input[0].split('-').map(Number);
    let count = 0;
    for (let value = min; value <= max; value++) {
      if (meets(String(value), min, max, part === 2)) count++;
    }
    return String(count);
  }
  if (day === 5) {
    const result = intcode(input[0], [part === 1 ? 1 : 5]);
    if (part === 1) return result.output.join(',');
    return result.output.length
      ? String(result.output[result.output.length - 1])
      : '';
  }
  if (day === 7 && part === 1) {
    let max = Number.NEGATIVE_INFINITY;
    for (const phases of permutations([0, 1, 2, 3, 4])) {
      let signal = 0;
      for (const phase of phases) {
        const result = intcode(input[0], [phase, signal]);
        signal = result.output[0];
      }
      max = Math.max(max, signal);
    }
    return String(max);
  }
  if (day === 8) {
    const width = 25;
    const height = 6;
    const layerSize = width * height;
    const pixels = input[0];
    if (part === 1) {
      const layers: string[] = [];
      for (let i = 0; i < pixels.length; i += layerSize)
        layers.push(pixels.slice(i, i + layerSize));
      const least = layers.reduce((best, layer) => {
        const zeros = (layer.match(/0/g) ?? []).length;
        const bestZeros = (best.match(/0/g) ?? []).length;
        return zeros < bestZeros ? layer : best;
      }, layers[0] ?? '');
      return String(
        (least.match(/1/g) ?? []).length * (least.match(/2/g) ?? []).length,
      );
    }
    if (part === 2) {
      const rows: string[] = [];
      for (let y = 0; y < height; y++) {
        let row = '';
        for (let x = 0; x < width; x++) {
          let pixel = '2';
          for (let i = y * width + x; i < pixels.length; i += layerSize) {
            pixel = pixels[i];
            if (pixel !== '2') break;
          }
          row += pixel === '1' ? '*' : ' ';
        }
        rows.push(row);
      }
      return rows.join('\n');
    }
  }
  if (day === 9) {
    const result = intcode(input[0], [part === 1 ? 1 : 2]);
    return result.output.length
      ? String(result.output[result.output.length - 1])
      : '';
  }
  return undefined;
}
