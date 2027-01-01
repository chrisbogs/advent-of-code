import {
  BadRequestException,
  Injectable,
  NotFoundException,
  NotImplementedException,
} from '@nestjs/common';
import { PuzzleInputService } from './puzzle-input.service';
import { solveYear2015 } from './solvers/year2015';
import { solveYear2016 } from './solvers/year2016';
import { solveYear2017 } from './solvers/year2017';
import { solveYear2018 } from './solvers/year2018';
import { solveYear2019 } from './solvers/year2019';
import { solveYear2020 } from './solvers/year2020';
import { solveYear2021 } from './solvers/year2021';
import { solveYear2022 } from './solvers/year2022';
import { solveYear2023 } from './solvers/year2023';

type YearSolver = (
  day: number,
  part: number,
  input: string[],
) => string | undefined | Promise<string | undefined>;

const supportedYears = new Set([
  2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026,
]);

const solvers: Partial<Record<number, YearSolver>> = {
  2015: solveYear2015,
  2016: solveYear2016,
  2017: solveYear2017,
  2018: solveYear2018,
  2019: solveYear2019,
  2020: solveYear2020,
  2021: solveYear2021,
  2022: solveYear2022,
  2023: solveYear2023,
};

@Injectable()
export class SolutionService {
  constructor(private readonly puzzleInputService: PuzzleInputService) {}

  isValidPuzzle(year: number, day: number, part: number): boolean {
    return (
      supportedYears.has(year) &&
      day >= 1 &&
      day <= 25 &&
      (part === 1 || part === 2)
    );
  }

  async getSolution(year: number, day: number, part: number): Promise<string> {
    if (!this.isValidPuzzle(year, day, part)) {
      throw new BadRequestException(
        'Invalid puzzle parameters. Year must be 2015-2026, day 1-25, part 1-2.',
      );
    }

    if (day === 25 && part === 2) {
      throw new BadRequestException('Day 25 part 2 does not exist');
    }

    let input: string[];
    try {
      input = await this.puzzleInputService.getInput(year, day);
    } catch (error) {
      if (isMissingFile(error)) {
        throw new NotFoundException(
          `Puzzle input not available for ${year} day ${day}`,
        );
      }

      throw error;
    }

    if (year >= 2024) {
      // The legacy implementations for these years are constant-return placeholders.
      return day === 5 ? '' : '0';
    }

    const solver = solvers[year];
    if (!solver) {
      throw new NotImplementedException(
        `Solutions for ${year} are not implemented in the NestJS server.`,
      );
    }

    const result = await solver(day, part, input);
    if (result === undefined) {
      throw new NotImplementedException(
        `Solution for ${year} day ${day} part ${part} is not implemented in the NestJS server.`,
      );
    }

    return result;
  }
}

function isMissingFile(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    error.code === 'ENOENT'
  );
}
