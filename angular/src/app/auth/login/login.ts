import { Component, inject, signal } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../auth.service';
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
  private router = inject(Router);
  email: string = '';
  password: string = '';
  // userEmail: any = '';
  errorMessage = signal<string>(''); //signal track only specific  values not the entire html
  isLoading = signal<boolean>(false);

 
  onSubmit() {
    // event.preventDefault();
    console.log('Email:', this.email);
    console.log('Password:', this.password);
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
        console.log('Login successful:', response);
        this.router.navigate(['/home']);
        localStorage.setItem('userEmail',this.email);
        this.isLoading.set(false);
        this.authService.setUser(this.email);
        // this.onLogin();
      },
      error: (error) => {
        console.error('Login failed:', error);
        this.errorMessage.set('Invalid email or password');
        this.isLoading.set(false);
      },
    });
  }
}
