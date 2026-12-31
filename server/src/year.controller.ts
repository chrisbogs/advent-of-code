import {
  BadRequestException,
  Controller,
  Get,
  NotImplementedException,
  Param,
  ParseIntPipe,
} from '@nestjs/common';

@Controller('Year')
export class YearController {
  @Get(':year/:day/:part')
  getSolution(
    @Param('year', ParseIntPipe) year: number,
    @Param('day', ParseIntPipe) day: number,
    @Param('part', ParseIntPipe) part: number,
  ): never {
    if (
      year < 2015 ||
      year > 2026 ||
      day < 1 ||
      day > 25 ||
      (part !== 1 && part !== 2)
    ) {
      throw new BadRequestException(
        'Invalid puzzle parameters. Year must be 2015-2026, day 1-25, part 1-2.',
      );
    }

    throw new NotImplementedException(
      'Puzzle solutions are not implemented in the NestJS server yet.',
    );
  }
}
