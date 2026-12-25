import { Component, signal, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';
// import { RouterLink } from '@angular/router';
import { ConfirmationModel } from '../../shared/confirmation-model/confirmation-model';
// ConfirmationModalConfig
@Component({
  imports: [RouterLink, ConfirmationModel],
  selector: 'app-about-page',
  styleUrl: './about-page.scss',
  templateUrl: './about-page.html',
})
export class AboutPage {

  router = inject(Router);
  onStart() {
    throw new Error('Method not implemented.');
  }

  openModal = signal<boolean>(false);



  // getData($event: { status: boolean; reason: string; }) {
  //   throw new Error('Method not implemented.');
  // }
  onClose() {
    this.openModal.set(false);
  }

  onSubmit($event: { status: boolean; reason: string; }) {
    this.openModal.set(false);
    this.router.navigate(["/auth/register"]);
  }

  onClick() {
    this.openModal.set(true);
  }

}
