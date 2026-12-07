import { Injectable } from '@nestjs/common';
import { OnboardingRepository } from './onboarding.repository';

@Injectable()
export class OnboardingService {
  constructor(private readonly repository: OnboardingRepository) {}

  getStatus(userId: string) {
    return this.repository.findStatus(userId);
  }

  getTours() {
    return this.repository.listActiveTours();
  }

  getTour(tourId: string) {
    return this.repository.findActiveTour(tourId);
  }

  start(userId: string, tourId: string) {
    return this.repository.start(userId, tourId);
  }

  updateProgress(userId: string, tourId: string, currentStepKey: string) {
    return this.repository.updateProgress(userId, tourId, currentStepKey);
  }

  complete(userId: string, tourId: string) {
    return this.repository.complete(userId, tourId);
  }

  dismiss(userId: string, tourId: string) {
    return this.repository.dismiss(userId, tourId);
  }
}
