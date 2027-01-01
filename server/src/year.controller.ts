import { Controller, Get, Header, Param, ParseIntPipe } from '@nestjs/common';
import { SolutionService } from './solution.service';

@Controller('Year')
export class YearController {
  constructor(private readonly solutionService: SolutionService) {}

  @Get(':year/:day/:part')
  @Header('Content-Type', 'text/plain; charset=utf-8')
  async getSolution(
    @Param('year', ParseIntPipe) year: number,
    @Param('day', ParseIntPipe) day: number,
    @Param('part', ParseIntPipe) part: number,
  ): Promise<string> {
    return this.solutionService.getSolution(year, day, part);
  }
}
