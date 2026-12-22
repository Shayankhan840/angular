import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ConfirmationModal, ConfirmationModalConfig } from '../../shared/confirmation-modal/confirmation-modal';

@Component({
  imports: [RouterLink, ConfirmationModal],
  selector: 'app-about-page',
  styleUrl: './about-page.scss',
  templateUrl: './about-page.html',
})
export class AboutPage {
onStart() {
throw new Error('Method not implemented.');
}

  openModal = signal<boolean>(false);
  temp: string = "shayan";
  temp2: ConfirmationModalConfig = {};


  getData($event: { status: boolean; reason: string; }) {
    throw new Error('Method not implemented.');
  }
 
  onClose(){
    this.openModal.set(false);
  }

  onClick() {
    this.openModal.set(true);
  }

}
