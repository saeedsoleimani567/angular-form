import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { SelectionModel } from '@angular/cdk/collections';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { LiveAnnouncer } from '@angular/cdk/a11y';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-student',
  imports: [MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule, MatSlideToggleModule, MatCheckboxModule, MatTableModule, ReactiveFormsModule, MatIconModule, MatChipsModule, CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './student.html',
  styleUrl: './student.css',
  standalone: true,
})
export default class Student {
  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      firstName: ['', [Validators.required,
        Validators.minLength(3)
      ]],
      lastName: ['', [Validators.required, Validators.minLength(3)]],
      age: ['', [Validators.required, Validators.min(6), Validators.max(90)]],
      schoolName: [''],
      books: this.fb.array([
        this.fb.control(['']),
      ])
    })
      console.log(this.form.value);
  }

  get getBooks(): FormArray {
    return this.form.get('books') as FormArray
  }

  displayedColumns: string[] = ['select', 'first-name', 'last-name', 'age', 'school-name', 'favorite-book'];
  dataSource = new MatTableDataSource<any>([]);
  form: FormGroup
  selection = new SelectionModel<any>(true, []);
  editIndex: number | null = null
  editMode = false

  generateRandomId(): string {
    return Math.random().toString(36).slice(2, 9);
  }

  onAddClick() {
    const newItem = {
      id: this.generateRandomId(),
      ...this.form.value,
    }
    console.log(this.form);

    this.dataSource.data.push({ ...newItem })
    this.dataSource.data = this.dataSource.data;
    console.log(this.dataSource);
    console.log(this.getBooks);

    const bookArray = (this.form.get('books') as FormArray)
    for(let i = 0; bookArray.length > i ; i++){
      bookArray.removeAt(i)
      console.log(bookArray.length);

    }


    this.form.reset()
    this.editMode = false
  }

  onEditClick() {
    const newItem = {
      id: this.generateRandomId(),
      ...this.form.value
    }
    if (this.editIndex !== null) {
      newItem.id = this.dataSource.data[this.editIndex].id
      this.dataSource.data[this.editIndex] = newItem
      this.editIndex = null
      this.selection.clear()
      this.form.reset()
    }
    this.dataSource.data = [...this.dataSource.data];
    this.editMode = false
  }

  onEditBtn() {
    const selectedRow = this.selection.selected[0]
    if (this.selection.selected[0]) {
      this.editIndex = this.dataSource.data.findIndex(item => item === selectedRow)
      this.form.patchValue(selectedRow, { emitEvent: false })
    }
    this.form.markAsPristine()
    this.editMode = true
  }

  onDeleteClick() {
    this.dataSource.data = this.dataSource.data.filter(item => item != this.selection.selected[0])
    this.dataSource.data = this.dataSource.data
    this.selection.deselect(this.selection.selected[0])
    this.form.reset()
    this.editMode = false
  }

  onNewClick() {
    this.form.reset()
    this.selection.deselect(this.selection.selected[0])
    this.editMode = false
  }

  addBook(book?: any): void {
    (this.form.get('books') as FormArray).push(
      this.fb.control(book ?? null,[])
    )
  }

  removeBook(index: number) {
    if(index !== 0)
    this.getBooks.removeAt(index)
  }

  selectRow(row: any, event: any) {
    this.selection.clear()
    if (event.checked) {
      this.selection.select(row)
    }
  }

  toggleAllRows() {
    if (this.isAllSelected()) {
      this.selection.clear();
    }
    this.selection.select(...this.dataSource.data);
  }

  isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  }

  checkboxLabel(row?: any): string {
    if (!row) {
      return `${this.isAllSelected() ? 'deselect' : 'select'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${row.position + 1}`;
  }
}
