import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Navbar } from '../home/component/navbar/navbar';
import { CreditPlan, CreditsService, PlanId } from './credits.service';

@Component({
  imports: [Navbar, RouterLink],
  selector: 'app-credits',
  styleUrl: './credits.scss',
  templateUrl: './credits.html',
})
export class Credits {
  private readonly creditsService = inject(CreditsService);
  private readonly router = inject(Router);

  readonly plans = this.creditsService.plans;
  readonly activePlanId = this.creditsService.activePlanId;

  selectPlan(plan: CreditPlan): void {
    if (plan.id === PlanId.Free) {
      this.creditsService.activateFreePlan();
      this.router.navigate(['/home']);
      return;
    }

    this.router.navigate(['/credits/payment', plan.id]);
  }
}
