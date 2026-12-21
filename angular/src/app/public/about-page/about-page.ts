import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ConfirmationModal } from '../../shared/confirmation-modal/confirmation-modal';

@Component({
  imports: [RouterLink, ConfirmationModal],
  selector: 'app-about-page',
  styleUrl: './about-page.scss',
  templateUrl: './about-page.html',
})
export class AboutPage {
  openModal = signal<boolean>(true);


  onStart() {
    this.openModal.set(true);
  }

}
