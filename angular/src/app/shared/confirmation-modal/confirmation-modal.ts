import { Component, Input, OnInit, output, Output } from '@angular/core';
import { FormControl, ReactiveFormsModule, ɵInternalFormsSharedModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
@Component({
  imports: [ɵInternalFormsSharedModule, ReactiveFormsModule],
  selector: 'app-confirmation-modal',
  styleUrl: './confirmation-modal.scss',
  templateUrl: './confirmation-modal.html',
})
export class ConfirmationModal implements OnInit {
   
  @Input() data: ConfirmationModalData = { heading: 'Get Started' } as ConfirmationModalData;
  onSubmit = output<{ status: boolean, reason: string }>();
  close = output<void>();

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
  onClose() {
    this.close.emit();
  }

  onSubmitting() {
    this.onSubmit.emit({ status: true, reason: this.reason.value || '' })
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


