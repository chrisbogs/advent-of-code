import {
  BadRequestException,
  Controller,
  Get,
  NotFoundException,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
import { PuzzleInputService } from './puzzle-input.service';

@Controller('api/FileReader')
export class FileReaderController {
  constructor(private readonly puzzleInputService: PuzzleInputService) {}

  @Get(':year/:day')
  async getPuzzleInput(
    @Param('year', ParseIntPipe) year: number,
    @Param('day', ParseIntPipe) day: number,
  ): Promise<string[]> {
    if (!isValidPuzzleDate(year, day)) {
      throw new BadRequestException(
        'Invalid parameters. Year must be 2015-2026, day 1-25.',
      );
    }

    try {
      return await this.puzzleInputService.getInput(year, day);
    } catch (error) {
      if (isMissingFile(error)) {
        throw new NotFoundException(
          `Puzzle input not available for ${year} day ${day}`,
        );
      }

      throw error;
    }
  }
}

function isValidPuzzleDate(year: number, day: number): boolean {
  return year >= 2015 && year <= 2026 && day >= 1 && day <= 25;
}

function isMissingFile(error: unknown): boolean {
  return error instanceof Error && 'code' in error && error.code === 'ENOENT';
}
