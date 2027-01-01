import { Component, OnInit, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ToastrService } from '@iqx-limited/ngx-toastr';
import { Navbar } from '../../home/component/navbar/navbar';
import { CreditPlan, CreditsService, PlanId } from '../credits.service';

@Component({
  imports: [Navbar, ReactiveFormsModule, RouterLink],
  selector: 'app-payment',
  styleUrl: './payment.scss',
  templateUrl: './payment.html',
})
export class Payment implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly creditsService = inject(CreditsService);
  private readonly toastr = inject(ToastrService);

  readonly cardTypes = ['Visa', 'Mastercard', 'American Express'];
  readonly selectedPlan = signal<CreditPlan | null>(null);

  readonly paymentForm = new FormGroup({
    cardType: new FormControl('Visa', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    cardHolderName: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(2)],
    }),
    cardNumber: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/^\d{13,19}$/)],
    }),
    cvc: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/^\d{3,4}$/)],
    }),
  });

  ngOnInit(): void {

    const planId = this.route.snapshot.paramMap.get('planId');
    const plan = this.creditsService.plans.find((p) => p.id === planId);

    if (!plan || plan.id === PlanId.Free) {
      this.toastr.error('Please select a paid credit plan.');
      this.router.navigate(['/credits']);
      return;
    }

    this.selectedPlan.set(plan);
  }

  onPurchase(): void {
    if (this.paymentForm.invalid) {
      this.paymentForm.markAllAsTouched();
      return;
    }

    const plan = this.selectedPlan();
    if (!plan) {
      this.router.navigate(['/credits']);
      return;
    }

    // Card details are never logged or stored in localStorage.
    this.creditsService.setPlan(plan.id);
    this.paymentForm.reset();
    this.toastr.success(`${plan.name} plan activated successfully.`);
    this.router.navigate(['/home']);
  }
}
