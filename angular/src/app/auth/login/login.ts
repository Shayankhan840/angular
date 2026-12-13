import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../auth.service';
import { User } from '../auth.model';
@Component({
  imports: [RouterLink],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  private authService = inject(AuthService);
  email: string = '';
  password: string = '';
  onSubmit(event: Event) {
    const user: User = {
      email: this.email,
      password: this.password,
    };
    this.authService.login(user);
    event.preventDefault();
  }
}
