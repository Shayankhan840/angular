import { Component } from '@angular/core';
import { ReactiveFormsModule, FormControl, FormGroup, Validators, ɵInternalFormsSharedModule } from '@angular/forms';


@Component({
  imports: [ɵInternalFormsSharedModule, ReactiveFormsModule],
  selector: 'app-student-form',
  styleUrl: './student-form.scss',
  templateUrl: './student-form.html',
})
export class StudentForm {

  studentRegistrationForm = new FormGroup({
    name: new FormControl("", [Validators.minLength(3), Validators.required]),
    email: new FormControl("", [Validators.minLength(8), Validators.required]),
    age: new FormControl("", [Validators.min(18), Validators.required])
  })


  getValues() {
    console.log("Name:", this.studentRegistrationForm.controls.name.value)
    console.log("Email:", this.studentRegistrationForm.controls.email.value)
    console.log("Age:", this.studentRegistrationForm.controls.age.value)


    this.studentRegistrationForm.reset();

    // this.studentRegistrationForm.controls.name.setValue("");
    // this.studentRegistrationForm.controls.email.setValue("");
    // this.studentRegistrationForm.controls.age.setValue("");

  }


}
