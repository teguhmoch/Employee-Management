import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { EmployeeFormComponent } from '../components/employee-form/employee-form.component';
import { Employee } from '../models/employee.model';
import { EmployeeService } from '../services/employee.service';

@Component({
  templateUrl: './employee-manage-page.component.html',
  imports: [RouterLink, EmployeeFormComponent],
})
export class EmployeeManagePageComponent {
  private readonly employeeService = inject(EmployeeService);
  private readonly router = inject(Router);
  private readonly toast = inject(MatSnackBar);

  private readonly route = inject(ActivatedRoute);
  protected readonly id = toSignal(this.route.paramMap.pipe(map(p => p.get('id'))), {
    initialValue: this.route.snapshot.paramMap.get('id'),
  });
  protected readonly employee = computed(() => this.employeeService.find(this.id()));

  protected save(employee: Employee): void {
    try {
      const id = this.id();
      const saved = id === null
        ? this.employeeService.add(employee)
        : employee.id === id && this.employeeService.update(employee);
      if (!saved) {
        this.toast.open('Data tidak dapat disimpan. Periksa kembali karyawan yang dipilih.', 'Tutup');
        return;
      }
    } catch {
      this.toast.open('Gagal menyimpan data pada tab ini. Coba lagi.', 'Tutup');
      return;
    }
    if (this.id() !== null) {
      const name = `${employee.firstName} ${employee.lastName}`;

       this.toast.open(`Data ${name} berhasil diperbarui.`, 'Tutup', {
        duration: 3500,
        verticalPosition: 'top',
        horizontalPosition: 'end',
        panelClass: 'employee-toast-edit',
      });
      } else {
        this.toast.open('Karyawan berhasil ditambahkan.', 'Tutup', {
          duration: 4000,
      });
    }

    void this.router.navigate(['/employee']);
  }
}
