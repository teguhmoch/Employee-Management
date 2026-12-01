import { Employee, EmployeeListFilters } from './../../models/employee.model';
import { Component, EventEmitter, inject, Input, OnDestroy, OnInit, Output } from "@angular/core";
import { AbstractComponentTable } from "../../../../shared/base/components/interfaces/table";
import { BehaviorSubject, Subject } from "rxjs";
import { ActionMenuClickAction, ActionsMenuEvent } from "../../../../layout/actions-menu/models/action-menu.model";
import { PageEvent } from "@angular/material/paginator";
import { MatTableDataSource, MatTable, MatHeaderCell, MatHeaderCellDef, MatCellDef, MatTableModule } from "@angular/material/table";
import { TablePagination } from "../../../../shared/base/components/interfaces/pagination";
import { TableSort, TableSortOptions } from "../../../../shared/base/components/interfaces/sort";
import { SortDirection, Sort, MatSort, MatSortHeader } from "@angular/material/sort";
import { PaginatorComponent } from "../../../../layout/paginator/paginator.component";
import { ActionsMenuComponent } from '../../../../layout/actions-menu/components/action-menu.component';
import { EmployeeService } from '../../services/employee.service';
import { CurrencyPipe, DatePipe } from '@angular/common';

@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html',
  imports: [
    MatSort,
    MatHeaderCell,
    MatHeaderCellDef,
    MatSortHeader,
    MatCellDef,
    PaginatorComponent,
    MatTableModule,
    ActionsMenuComponent,
    DatePipe,
    CurrencyPipe
],
})

export class EmployeeListComponent
  implements
    OnInit,
    AbstractComponentTable<Employee>,
    TablePagination,
    TableSort{

  private readonly employeeService = inject(EmployeeService);

  //table
  readonly displayedColumns: string[] = [
    'username',
    'name',
    'email',
    'birthDate',
    'basicSalary',
    'group',
    'description',
    'status',
    'actions'
  ];

  @Output() actionSelected: EventEmitter<ActionsMenuEvent<Employee>> = new EventEmitter<ActionsMenuEvent<Employee>>();

  page = 1;
  limit = 20;
  readonly dataSource = new MatTableDataSource<Employee>();
  dataTotal = 0;
  readonly data$ = new BehaviorSubject<Employee[]>([]);

  //sort
  sortActive: string = 'name';
  sortDirection: SortDirection = 'asc';
  @Input() sortOptions?: TableSortOptions = {
    active: 'name',
    direction: 'asc'
  };
  @Output() readonly sortChange? = new EventEmitter<Sort>();

  //SEARCH
  private activeFilters: EmployeeListFilters = {
  keyword: '',
  department: '',
};

@Input()
set filters(value: EmployeeListFilters) {
  const keyword = value.keyword.trim().toLowerCase();
  const department = value.department;

  if (
    keyword === this.activeFilters.keyword &&
    department === this.activeFilters.department
  ) {
    return;
  }

  this.activeFilters = { keyword, department };
  this.page = 1;
  this.getData();
}

  ngOnInit(): void {
    if (this.sortOptions) {
      this.applySort(this.sortOptions);
    }

    this.getData();
  }

  applySort(options?: TableSortOptions): void {
    if (!options) return;

    this.sortActive = options.active;
    this.sortDirection = options.direction;
  }

  onSortChange(event: Sort): void {
    this.sortActive = event.active;
    this.sortDirection = event.direction;
    this.page = 1;
    this.getData();
    this.sortChange?.emit(event);
  }

  assignPagination(event: PageEvent): void {
    this.page = event.pageIndex + 1;
    this.limit = event.pageSize;
  }

  onPageChange(event: PageEvent): void {
    this.assignPagination(event);
    this.getData();
  }

  //karena search & sort client side, maka saya taruh prosesnya di pada saat get data
  getData(): void {
    const { keyword, department } = this.activeFilters;

    const matches = this.employeeService.list().filter(employee => {
      const fullName = `${employee.firstName} ${employee.lastName}`;

      const matchesKeyword = [
        fullName,
        employee.username,
        employee.email,
        employee.group,
      ].some(value => value.toLowerCase().includes(keyword));

      const matchesDepartment =
        department === '' || employee.group === department;

        return matchesKeyword && matchesDepartment;
    });

    //sort works
    const {sortActive, sortDirection} = this;

    //special treatment for sort by name (firstName + lastName)
    if (sortDirection && sortActive !== 'actions')  {
      const valueOf = (employee: Employee) => sortActive === 'name'
      ? `${employee.firstName} ${employee.lastName}` : this.dataSource.sortingDataAccessor(employee, sortActive);

      matches.sort((left, right) => {
        const a = valueOf(left);
        const b = valueOf(right);

        const order = typeof a === 'number' && typeof b === 'number'
      ? a - b
      : String(a).localeCompare(String(b), 'id');

      return sortDirection === 'asc' ? order : -order;

      })
    }

    //result data from sort & search
    this.assignData(matches);
  }

  assignData(data: Employee[]): void {

    const lastPage = Math.max(1, Math.ceil(data.length / this.limit));
    this.page = Math.min(this.page, lastPage);
    const start = (this.page - 1) * this.limit;

    this.dataTotal = data.length;
    this.dataSource.data = data.slice(start, start + this.limit);
    this.data$.next(data);
  }

  onActionSelected(event: ActionsMenuEvent<Employee, ActionMenuClickAction>): void {
    this.actionSelected.emit(event);
  }

}
