import { Component, signal, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';
// import { RouterLink } from '@angular/router';
import { ConfirmationModal, ConfirmationModalConfig } from '../../shared/confirmation-modal/confirmation-modal';

@Component({
  imports: [RouterLink, ConfirmationModal],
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
  temp: string = "shayan";
  temp2: ConfirmationModalConfig = {};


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
