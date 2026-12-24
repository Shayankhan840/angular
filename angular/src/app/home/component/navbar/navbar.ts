import { Component, signal } from '@angular/core';
import { inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../auth/auth.service';
@Component({
  imports: [RouterLink],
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
        this.router.navigate(['/auth']);
        console.log('Logout successful');
        localStorage.removeItem('userEmail');
      },
      error: (err) => {
        console.error('Logout failed:', err);
      },
    });
  }

  openForm() {
    this.router.navigate(['/prac']);
  }

}
