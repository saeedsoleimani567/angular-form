import { SelectionModel } from '@angular/cdk/collections';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatError, MatInputModule } from '@angular/material/input';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-instructor',
  imports: [MatFormFieldModule, MatIconModule, MatInputModule, FormsModule, MatButtonModule, MatError, CommonModule, MatTableModule],
  templateUrl: './instructor.html',
  styleUrl: './instructor.css'
})
export default class Instructor {
  displayedColumns: string[] = ['first-name', 'last-name', 'age', 'city'];
  selection = new SelectionModel<any>(true, []);
  dataSource = new MatTableDataSource<any>([]);

  onAddClick(form: NgForm) {
 const newItem = {
      ...form.value
    }
    this.dataSource.data.push({ ...newItem })
    this.dataSource.data = this.dataSource.data
    form.reset()
  }

  onNewClick(form: NgForm) {
    form.reset()
  }
}
