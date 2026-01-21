import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-add-property',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-property.html',
  styleUrls: ['./add-property.css']
})
export class AddPropertyComponent {

  propertyForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.propertyForm = this.fb.group({
      title: ['', Validators.required],
      type: ['Buy', Validators.required],
      location: ['', Validators.required],
      price: ['', [Validators.required, Validators.min(1000)]],
      bedrooms: ['', [Validators.required, Validators.min(1)]],
      area: ['', [Validators.required, Validators.min(100)]],
      agent: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.propertyForm.valid) {
      console.log('New Property:', this.propertyForm.value);
      alert('Property added successfully!');
      this.propertyForm.reset({ type: 'Buy' });
    }
  }
}
