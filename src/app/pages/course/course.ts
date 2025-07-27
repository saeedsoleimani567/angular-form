import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';

interface Instructor {
  value: string;
  viewValue: string;
}

@Component({
  selector: 'app-course',
  standalone: true,
  imports: [MatFormFieldModule, MatInputModule, MatSelectModule, FormsModule, ReactiveFormsModule, MatTableModule, MatButtonModule, CommonModule, MatDatepickerModule,],
  templateUrl: './course.html',
  styleUrl: './course.css'
})
export default class Course implements OnInit {
  form: FormGroup
  displayedColumns: string[] = ['instructor', 'students', 'start-date', 'end-date', 'description'];
  dataSource = new MatTableDataSource<any>([]);
  students: string[] = ['علی صفوی', 'مرتضی محمدی', 'محسن سلطانی', 'ابراهیم جلالی', 'حامد آقابابایی', 'احمد احمدی'];
  instructors: Instructor[] = [
    { value: 'زمانی-0', viewValue: 'آقای زمانی' },
    { value: 'رضایی-1', viewValue: 'آقای رضایی' },
    { value: 'سلیمانی-2', viewValue: 'آقای سلیمانی' },
    { value: 'شریفی-3', viewValue: 'آقای شریفی' },
    { value: 'محمدی-4', viewValue: 'آقای محمدی' },
  ];

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      instructor: ['', Validators.required],
      students: ['', Validators.required],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      description: [''],
    })

  }
 
  get getStudents(): FormArray {
    return this.form.get('students') as FormArray
  }

  onAddClick() {
    const newItem = {
      ...this.form.value
    }
    const currentData = this.dataSource.data.slice()
    currentData.push({ ...newItem })
    this.dataSource.data = currentData
    this.form.reset()
    localStorage.setItem('courses', JSON.stringify(currentData))
  }

  ngOnInit(): void {
  const savedData = localStorage.getItem('courses');
  if (savedData) {
    this.dataSource.data = JSON.parse(savedData);
  }
}

  onNewClick() {
    this.form.reset()
  }

}
