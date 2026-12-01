import { Component, DestroyRef, inject, OnDestroy, OnInit, viewChild } from "@angular/core";
import { AbstractPageComponent, ListenActivatedRouteData, QueryParamsChanges } from "../../../shared/base/components/interfaces/page";
import { ActivatedRoute, Params, Router } from "@angular/router";
import { Title } from "@angular/platform-browser";
import { TableSortOptions } from "../../../shared/base/components/interfaces/sort";
import { isEmpty, Subject, takeUntil } from "rxjs";
import { ActionsMenuEvent } from "../../../layout/actions-menu/models/action-menu.model";
import { Employee, EmployeeListFilters } from "../models/employee.model";
import { Sort } from "@angular/material/sort";
import { EmployeeListComponent } from "../components/employee-list/employee-list.component";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { MatSnackBar, MatSnackBarRef } from '@angular/material/snack-bar';
import { DeleteConfirmationComponent } from "../components/confirmation/delete/delete-confirmation.component";
import { EmployeeService } from "../services/employee.service";
import { EMPLOYEE_GROUPS } from "../config/employee.constants";

@Component({
  templateUrl: './employee-index-page.component.html',
  imports: [
    EmployeeListComponent
  ]
})
export class EmployeeIndexPageComponent implements OnInit, OnDestroy, AbstractPageComponent, QueryParamsChanges, ListenActivatedRouteData {

    pageTitle: string = 'Employee Management ';

    queryParams: Params = {};


    readonly departments = EMPLOYEE_GROUPS;

    filters: EmployeeListFilters = {
      keyword: '',
      department: '',
    };

    sortOptions: TableSortOptions = {
        active: 'firstName',
        direction: 'asc'
    };

    protected unsubs$: Subject<null> = new Subject<null>();

    private readonly router = inject(Router);
    private readonly activatedRoute = inject(ActivatedRoute);
    private readonly destroyRef = inject(DestroyRef);
    private readonly title = inject(Title);
    private readonly snackBar = inject(MatSnackBar);
    private deletePrompt?: MatSnackBarRef<DeleteConfirmationComponent>;
    private readonly employeeList = viewChild.required(EmployeeListComponent);
    private readonly employeeService = inject(EmployeeService);

    ngOnInit(): void {
        this.onQueryParamsChanges();
        this.listenActivatedRouteData();
    }

    ngOnDestroy(): void {
        this.unsubs$.next(null);
        this.unsubs$.unsubscribe();
    }

    onSearch(keyword: string, department: string): void {
      void this.router.navigate([], {
      relativeTo: this.activatedRoute,
      queryParams: {
        searchquery: keyword.trim() || null,
        department: department || null,
      },
        queryParamsHandling: 'merge',
        replaceUrl: true,
      });
    }

    onQueryParamsChanges(): void {
      this.activatedRoute.queryParamMap
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe(params => {
        this.filters = {
          keyword: params.get('searchquery') ?? '',
          department: params.get('department') ?? '',
        };
      });
    }

    listenActivatedRouteData(): void {
        this.activatedRoute.data.pipe(takeUntil(this.unsubs$)).subscribe({
            next: (data) => {
                this.pageTitle = data['pageTitle'] ?? 'Employee Management';
                this.title.setTitle(this.pageTitle);
            }
        });
    }


    onActionSelected(event: ActionsMenuEvent<Employee>): void {
        switch (event.action) {
            case 'add':
                this.router.navigate(['manage'], { relativeTo: this.activatedRoute });
                break;

            case 'view':
              if (event.data?.id) {
                void this.router.navigate([event.data.id], {
                  relativeTo: this.activatedRoute,
                  queryParamsHandling: 'preserve',
                });
              }
              break;

            case 'update':
              this.router.navigate(['manage',event.data?.id], { relativeTo: this.activatedRoute });
              break;

            case 'delete':
              if (event.data) this.confirmDelete(event.data);
              break;

          default:
            break;
        }
    }

    private confirmDelete(employee: Employee): void {
        if (this.deletePrompt) return;
        const name = `${employee.firstName} ${employee.lastName}`;
        const ref = this.snackBar.openFromComponent(DeleteConfirmationComponent, {
            data: name,
            duration: 0,
            announcementMessage: `Hapus ${name}? Pilih Batal atau Hapus.`,
            panelClass: 'employee-toast-delete',
            verticalPosition: 'top',
            horizontalPosition: 'end',
        });
        this.deletePrompt = ref;
        ref.afterDismissed().pipe(takeUntilDestroyed(this.destroyRef)).subscribe(result => {
            this.deletePrompt = undefined;
            if (!result.dismissedByAction) return;
            let removed: boolean;
            try {
                removed = this.employeeService.remove(employee.id);
            } catch {
                this.showDeleteMessage('Gagal menghapus data dari sesi ini. Coba lagi.');
                return;
            }
            this.employeeList().getData();
            this.showDeleteMessage(removed ? `${name} berhasil dihapus.` : 'Karyawan sudah tidak tersedia.');
        });
    }

    private showDeleteMessage(message: string): void {
        this.snackBar.open(message, 'Tutup', {
            duration: 4000,
            panelClass: 'employee-toast-delete',
            verticalPosition: 'top',
            horizontalPosition: 'end',
        });
    }

    onSortChange(event: Sort): void {
        this.router.navigate(['.'], {
            relativeTo: this.activatedRoute,
            queryParams: {
                sortActive: event.active,
                sortDirection: event.direction
            },
            queryParamsHandling: 'merge'
        });
    }

    private showActionToast(action: 'update' | 'delete', employee: Employee): void {
      const name = `${employee.firstName} ${employee.lastName}`;
      const isEdit = action === 'update';

    this.snackBar.open(
      `Simulasi ${isEdit ? 'edit' : 'hapus'} karyawan: ${name}.`,
      'Tutup',
      {
        duration: 3500,
        horizontalPosition: 'end',
        verticalPosition: 'top',
        panelClass: isEdit ? 'employee-toast-edit' : 'employee-toast-delete',
      },
    );
  }
}
