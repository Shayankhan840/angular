import { Injectable, computed, signal } from '@angular/core';

export enum PlanId {
  Free = 'free',
  Starter = 'starter',
  Standard = 'standard',
  Pro = 'pro',
}

export enum FeatureId {
  AddTodo = 'add_todo',
  UpdateTodo = 'update_todo',
  DeleteTodo = 'delete_todo',
}

export interface CreditFeature {
  id: FeatureId;
  name: string;
  cost: number;
}

export interface CreditPlan {
  id: PlanId;
  name: string;
  price: number;
  credits: number;
  description: string;
  features: string[];
}

const ACTIVE_PLAN_KEY = 'activePlan';

@Injectable({
  providedIn: 'root',
})
export class CreditsService {
  readonly features: CreditFeature[] = [
    { id: FeatureId.AddTodo, name: 'Add a todo', cost: 3 },
    { id: FeatureId.UpdateTodo, name: 'Update a todo', cost: 2 },
    { id: FeatureId.DeleteTodo, name: 'Delete a todo', cost: 1 },
  ];

  readonly plans: CreditPlan[] = [
    {
      id: PlanId.Free,
      name: 'Free',
      price: 0,
      credits: 20,
      description: 'Default plan for new accounts.',
      features: [
        '20 credits included',
        'Active automatically',
      ],
    },
    {
      id: PlanId.Starter,
      name: 'Starter',
      price: 5,
      credits: 100,
      description: 'For light and occasional use.',
      features: [
        '100 credits included',
        'One-time purchase',
        'No expiration date',
      ],
    },
    {
      id: PlanId.Standard,
      name: 'Standard',
      price: 15,
      credits: 500,
      description: 'For regular everyday work.',
      features: [
        '500 credits included',
        'One-time purchase',
        'No expiration date',
      ],
    },
    {
      id: PlanId.Pro,
      name: 'Pro',
      price: 35,
      credits: 1500,
      description: 'For frequent and heavy usage.',
      features: [
        '1,500 credits included',
        'One-time purchase',
        'No expiration date',
      ],
    },
  ];

  readonly activePlanId = signal<PlanId>(this.getStoredPlan());
  readonly activePlan = computed(
    () => this.plans.find((plan) => plan.id === this.activePlanId()) ?? this.plans[0],
  );

  activateFreePlan() {
    this.setPlan(PlanId.Free);
  }

  setPlan(planId: PlanId) {
    this.activePlanId.set(planId);
    localStorage.setItem(ACTIVE_PLAN_KEY, planId);
  }

  private getStoredPlan(): PlanId {
    const saved = localStorage.getItem(ACTIVE_PLAN_KEY);
    return this.plans.some((plan) => plan.id === saved) ? (saved as PlanId) : PlanId.Free;
  }
}
