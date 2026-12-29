import { Component } from '@angular/core';
import { ReactiveFormsModule, FormControl, FormGroup, Validators, ɵInternalFormsSharedModule } from '@angular/forms';


@Component({
  imports: [ɵInternalFormsSharedModule, ReactiveFormsModule],
  selector: 'app-student-form',
  styleUrl: './student-form.scss',
  templateUrl: './student-form.html',
})
export class StudentForm {

  registrationForm = new FormGroup({
    name: new FormControl("", [Validators.minLength(3), Validators.required]),
    email: new FormControl("", [Validators.minLength(8), Validators.required]),
    age: new FormControl("", [Validators.min(18), Validators.required])
  })


  getValues() {
    console.log("Name:", this.registrationForm.controls.name.value)
    console.log("Email:", this.registrationForm.controls.email.value)
    console.log("Age:", this.registrationForm.controls.age.value)

    this.registrationForm.reset();
  }



}
