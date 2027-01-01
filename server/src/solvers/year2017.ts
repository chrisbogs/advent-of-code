function digits(line: string): number[] {
  return [...line].filter((digit) => digit >= '0' && digit <= '9').map(Number);
}

function checksum(input: string[]): number {
  if (input === null) return 0;
  return input.reduce((sum, line) => {
    const numbers = line.trim().split(/\s+/).filter(Boolean).map(Number);
    if (numbers.length === 0) return sum;
    return sum + Math.abs(Math.max(...numbers) - Math.min(...numbers));
  }, 0);
}

function divisibleChecksum(input: string[]): number {
  if (input === null) return 0;
  let sum = 0;
  for (const line of input) {
    const numbers = line.trim().split(/\s+/).filter(Boolean).map(Number);
    for (let i = 0; i < numbers.length; i++) {
      for (let j = 0; j < numbers.length; j++) {
        if (i !== j && numbers[j] !== 0 && numbers[i] % numbers[j] === 0) {
          sum += numbers[i] / numbers[j];
          break;
        }
      }
    }
  }
  return sum;
}

function validPassphrases(input: string[]): number {
  return input.filter((line) => {
    const words = line.trim().split(/\s+/).filter(Boolean);
    return new Set(words).size === words.length;
  }).length;
}

export function solveYear2017(
  day: number,
  part: number,
  input: string[],
): string | undefined {
  if (day === 1 && (part === 1 || part === 2)) {
    const numbers = digits(input[0]);
    const offset = part === 1 ? 1 : Math.floor(numbers.length / 2);
    let sum = 0;
    for (let index = 0; index < numbers.length; index++) {
      if (numbers[index] === numbers[(index + offset) % numbers.length]) {
        sum += numbers[index];
      }
    }
    return String(sum);
  }
  if (day === 2 && part === 1) return String(checksum(input));
  if (day === 2 && part === 2) return String(divisibleChecksum(input));
  if (day === 4 && part === 1) return String(validPassphrases(input));
  return undefined;
}
