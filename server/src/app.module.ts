import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { FileReaderController } from './file-reader.controller';
import { PuzzleInputService } from './puzzle-input.service';
import { SolutionService } from './solution.service';
import { YearController } from './year.controller';

@Module({
  controllers: [AppController, FileReaderController, YearController],
  providers: [PuzzleInputService, SolutionService],
})
export class AppModule {}
