import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../auth.service';
import { User } from '../auth.model';

@Component({
  imports: [RouterLink],
  selector: 'app-register',
  styleUrl: './register.scss',
  templateUrl: './register.html',
})
export class Register {
  private authService = inject(AuthService);
  email: string = '';
  password: string = '';
  onSubmit(event: Event) {
    const user: User = {
      email: this.email,
      password: this.password,
    };
    this.authService.register(user);
    event.preventDefault();
  }
}
