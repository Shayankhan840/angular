import { Component, Input, OnInit, output, Output } from '@angular/core';
import { FormControl, ReactiveFormsModule, ɵInternalFormsSharedModule } from '@angular/forms';

@Component({
  imports: [ɵInternalFormsSharedModule, ReactiveFormsModule],
  selector: 'app-confirmation-modal',
  styleUrl: './confirmation-modal.scss',
  templateUrl: './confirmation-modal.html',
})
export class ConfirmationModal implements OnInit {

  @Input() data: ConfirmationModalData = { heading: 'Get Started' } as ConfirmationModalData;
  onClose = output<{ status: boolean, reason: string }>();


  reason = new FormControl<string>('');

  constructor() {
    // this.reason.valueChanges.subscribe( (value) => {
    //   console.log(value);
    // })
  }

  ngOnInit() {
    this.reason.valueChanges.subscribe((value) => {
      console.log(value);
    })
  }


  onSubmit() {
    this.onClose.emit({ status: true, reason: this.reason.value || '' })
  }

}

export interface ConfirmationModalData {
  heading?: string;
  description?: string;
  submitButtonText?: string;
  cancelButtonText?: string;
  config?: ConfirmationModalConfig;
  enableInput?: boolean;
}

export interface ConfirmationModalConfig {
  height?: string;
  width?: string;
  submitButtonColor?: string;
  cancelButtonColor?: string;
}

shayan
