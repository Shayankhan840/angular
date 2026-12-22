import { Component, signal, Input, SimpleChanges } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-permission-modal',
  styleUrl: './permission-modal.scss',
  templateUrl: './permission-modal.html',
})



export class PermissionModal {

  @Input() details: PermissionModalDetails = { mode: 'CONFIRMATION' };
  description = signal<string>('')
  heading = signal<string>('')

}



interface PermissionModalDetails {
  heading?: string
  description?: string,
  mode: 'CONFIRMATION' | 'WARNINING'
}