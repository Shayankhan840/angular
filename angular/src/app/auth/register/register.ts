import { Component, inject, signal } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { CreditsService } from '../../credits/credits.service';
import { FormsModule } from '@angular/forms';
import { User } from '../auth.model';

@Component({
  imports: [RouterLink, FormsModule],
  selector: 'app-register',
  styleUrl: './register.scss',
  templateUrl: './register.html',
})

export class Register {
  private authService = inject(AuthService);
  private readonly creditsService = inject(CreditsService);
  private router = inject(Router);
  email: string = '';
  password: string = '';
  errorMessage = signal<string>('');
  isLoading = signal<boolean>(false);

  // event.preventDefault();
  onSubmit() {
    if (this.email.trim() === '' || this.password.trim() === '') {
      this.errorMessage.set('Email and password are required.');
      return;
    }
    this.isLoading.set(true);
    const user: User = {
      email: this.email,
      password: this.password,
    };
    this.authService.register(user).subscribe({
      next: () => {
        this.creditsService.activateFreePlan();
        this.router.navigate(['/auth']);
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error('Registration failed:', error);
        this.errorMessage.set('Registration failed. Please try again.');
        this.isLoading.set(false);
      },
    });
  }
}
