import { Component, inject, signal } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { CreditsService } from '../../credits/credits.service';
import { FormsModule } from '@angular/forms';
import { User } from '../auth.model';

@Component({
  imports: [RouterLink, FormsModule],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  private authService = inject(AuthService);
  private readonly creditsService = inject(CreditsService);
  private router = inject(Router);
  email: string = '';
  password: string = '';
  errorMessage = signal<string>(''); //signal track only specific  values not the entire html
  isLoading = signal<boolean>(false);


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
    this.authService.login(user).subscribe({
      next: (response) => {
        this.authService.setUser(this.email);
        this.creditsService.activateFreePlan();
        this.router.navigate(['/home']);
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error('Login failed:', error);
        this.errorMessage.set('Invalid email or password');
        this.isLoading.set(false);
      },
    });
  }
}
