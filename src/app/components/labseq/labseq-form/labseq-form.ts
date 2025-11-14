import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-labseq-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './labseq-form.html',
  styleUrl: './labseq-form.scss',
})
export class LabseqForm {
  form: FormGroup;
  @Output() submitForm = new EventEmitter();

  constructor(
    private fb: FormBuilder
    ) {
    this.form = this.fb.group({
      quantity: ['', [Validators.required, Validators.pattern('^[0-9]+$')]],
      returnType: ['list', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitForm.emit(this.form.value);
  }
}
