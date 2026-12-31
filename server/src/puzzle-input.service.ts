import { Injectable } from '@nestjs/common';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

@Injectable()
export class PuzzleInputService {
  async getInput(year: number, day: number): Promise<string[]> {
    const filePath = resolve(
      process.cwd(),
      '..',
      'shared',
      'PuzzleInput',
      String(year),
      `${day}.txt`,
    );
    const contents = await readFile(filePath, 'utf8');
    const lines = contents.replace(/^\uFEFF/, '').split(/\r\n|\n|\r/);

    if (lines.at(-1) === '') {
      lines.pop();
    }

    return contents.length === 0 ? [] : lines;
  }
}
