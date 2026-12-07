import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { CurrentUser } from 'src/common/decorator';
import { JWTGuards, UsersGuards } from 'src/common/guard';
import { OnboardingService } from './onboarding.service';
import { StartTourDto } from './dto/start-tour.dto';
import { TourActionDto } from './dto/tour-action.dto';
import { UpdateProgressDto } from './dto/update-progress.dto';

@UseGuards(JWTGuards, UsersGuards)
@Controller('onboarding')
export class OnboardingController {
  constructor(private readonly service: OnboardingService) {}

  @Get('status')
  getStatus(@CurrentUser() user: { id: string }) {
    return this.service.getStatus(user.id);
  }

  @Get('tours')
  getTours() {
    return this.service.getTours();
  }

  @Get('tours/:tourId')
  getTour(@Param('tourId') tourId: string) {
    return this.service.getTour(tourId);
  }

  @Post('start')
  start(
    @Body() dto: StartTourDto,
    @CurrentUser() user: { id: string },
  ) {
    return this.service.start(user.id, dto.tourId);
  }

  @Patch('progress')
  updateProgress(
    @Body() dto: UpdateProgressDto,
    @CurrentUser() user: { id: string },
  ) {
    return this.service.updateProgress(
      user.id,
      dto.tourId,
      dto.currentStepKey,
    );
  }

  @Post('complete')
  complete(
    @Body() dto: TourActionDto,
    @CurrentUser() user: { id: string },
  ) {
    return this.service.complete(user.id, dto.tourId);
  }

  @Post('dismiss')
  dismiss(
    @Body() dto: TourActionDto,
    @CurrentUser() user: { id: string },
  ) {
    return this.service.dismiss(user.id, dto.tourId);
  }
}
