import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Navbar } from '../home/component/navbar/navbar';

interface CreditPlan {
  id: string;
  name: string;
  credits: number;
  price: number;
  description: string;
  features: string[];
}

@Component({
  imports: [Navbar, RouterLink],
  selector: 'app-credits',
  styleUrl: './credits.scss',
  templateUrl: './credits.html',
})
export class Credits {
  readonly plans: CreditPlan[] = [
    {
      id: 'starter',
      name: 'Starter',
      credits: 100,
      price: 5,
      description: 'For light and occasional use.',
      features: [
        '100 credits included',
        'One-time purchase',
        'No expiration date',
      ],
    },
    {
      id: 'standard',
      name: 'Standard',
      credits: 500,
      price: 15,
      description: 'For regular everyday work.',
      features: [
        '500 credits included',
        'One-time purchase',
        'No expiration date',
        'Better value per credit',
      ],
    },
    {
      id: 'pro',
      name: 'Pro',
      credits: 1500,
      price: 35,
      description: 'For frequent and heavy usage.',
      features: [
        '1,500 credits included',
        'One-time purchase',
        'No expiration date',
        'Lowest cost per credit',
      ],
    },
  ];
}
