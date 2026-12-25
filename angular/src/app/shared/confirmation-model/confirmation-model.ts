import { Component, input, output } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-confirmation-model',
  styleUrl: './confirmation-model.scss',
  templateUrl: './confirmation-model.html',
})

export class ConfirmationModel {
  reason = new FormControl('');
  data = input<confirmationModelData>();
  config = input<ConfirmationModelConfig>();
  close = output<response>()


  onAction(result: boolean) {
    this.close.emit({
      reason: this.reason.value || "",
      result: result
    })
  }
}

export interface confirmationModelData {
  heading: string,
  description: string,
  reson: string,
  // config: ConfirmationModelCongfig
}

export interface response {
  reason: string,
  result: boolean

}

export interface ConfirmationModelConfig {
  height: string,
  width: string,
  prmiaryButton: string,
  secondryButton: string,
}