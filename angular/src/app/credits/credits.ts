import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Navbar } from '../home/component/navbar/navbar';
import { CreditsService } from './credits.service';

@Component({
  imports: [Navbar, RouterLink],
  selector: 'app-credits',
  styleUrl: './credits.scss',
  templateUrl: './credits.html',
})
export class Credits {
  private readonly creditsService = inject(CreditsService);

  readonly plans = this.creditsService.plans;
  readonly activePlanId = this.creditsService.activePlanId;
}
