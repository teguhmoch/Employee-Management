import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { Employee } from '../../models/employee.model';

@Component({
  selector: 'app-employee-detail',
  templateUrl: './employee-detail.component.html',
  imports: [CurrencyPipe, DatePipe],
})
export class EmployeeDetailComponent {
  readonly employee = input.required<Employee>();
}
