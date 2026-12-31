import { Component, signal } from '@angular/core';
import { inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../auth/auth.service';
@Component({
  imports: [],
  selector: 'app-navbar',
  styleUrl: './navbar.scss',
  templateUrl: './navbar.html',
})
export class Navbar {
  isFormOpen = signal(false);
  authService = inject(AuthService);
  private router = inject(Router);
  userEmail = localStorage.getItem('userEmail');

  // console.log(this.authService.user());

  onLogout() {
    this.authService.logout().subscribe({
      next: () => {
        this.authService.setUser(null);
        this.router.navigate(['/auth']);
      },
      error: (err) => {
        console.error('Logout failed:', err);
      },
    });
  }

  openForm() {
    this.router.navigate(['/prac']);
  }

  openCredits() {
    this.router.navigate(['/credits']);
  }

}
