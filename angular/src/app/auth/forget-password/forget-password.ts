import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({
  imports: [RouterLink],
  selector: 'app-forget-password',
  styleUrl: './forget-password.scss',
  templateUrl: './forget-password.html',
})
export class ForgetPassword {
  onSubmit(e: Event) {
    e.preventDefault();
  }
}
