import { Injectable, computed, signal } from '@angular/core';

export enum PlanId {
  Free = 'free',
  Starter = 'starter',
  Standard = 'standard',
  Pro = 'pro',
}

export interface CreditPlan {
  id: PlanId;
  name: string;
  price: number;
  credits: number | null;
  maxTodos: number | null;
  canEditTodos: boolean;
  description: string;
  features: string[];
}

const ACTIVE_PLAN_KEY = 'activePlan';

@Injectable({
  providedIn: 'root',
})
export class CreditsService {
  readonly plans: CreditPlan[] = [
    {
      id: PlanId.Free,
      name: 'Free',
      price: 0,
      credits: null,
      maxTodos: 10,
      canEditTodos: false,
      description: 'Default plan for new accounts.',
      features: [
        'Up to 10 todos',
        'Editing todos disabled',
        'Active automatically',
      ],
    },
    {
      id: PlanId.Starter,
      name: 'Starter',
      price: 5,
      credits: 100,
      maxTodos: null,
      canEditTodos: true,
      description: 'For light and occasional use.',
      features: [
        '100 credits included',
        'Edit todos enabled',
        'One-time purchase',
        'No expiration date',
      ],
    },
    {
      id: PlanId.Standard,
      name: 'Standard',
      price: 15,
      credits: 500,
      maxTodos: null,
      canEditTodos: true,
      description: 'For regular everyday work.',
      features: [
        '500 credits included',
        'Edit todos enabled',
        'One-time purchase',
        'No expiration date',
      ],
    },
    {
      id: PlanId.Pro,
      name: 'Pro',
      price: 35,
      credits: 1500,
      maxTodos: null,
      canEditTodos: true,
      description: 'For frequent and heavy usage.',
      features: [
        '1,500 credits included',
        'Edit todos enabled',
        'One-time purchase',
        'No expiration date',
      ],
    },
  ];

  readonly activePlanId = signal<PlanId>(this.getStoredPlan());
  readonly activePlan = computed(
    () => this.plans.find((plan) => plan.id === this.activePlanId()) ?? this.plans[0],
  );
  readonly canEditTodos = computed(() => this.activePlan().canEditTodos);

  activateFreePlan() {
    this.setPlan(PlanId.Free);
  }

  setPlan(planId: PlanId) {
    this.activePlanId.set(planId);
    localStorage.setItem(ACTIVE_PLAN_KEY, planId);
  }

  canCreateTodo(currentCount: number): boolean {
    const maxTodos = this.activePlan().maxTodos;
    return maxTodos === null || currentCount < maxTodos;
  }

  private getStoredPlan(): PlanId {
    const saved = localStorage.getItem(ACTIVE_PLAN_KEY);
    return this.plans.some((plan) => plan.id === saved) ? (saved as PlanId) : PlanId.Free;
  }
}
