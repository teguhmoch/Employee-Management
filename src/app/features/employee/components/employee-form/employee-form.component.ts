import { formatDate } from '@angular/common';
import { Component, computed, inject, input, OnChanges, output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, ValidatorFn, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Employee } from '../../models/employee.model';
import { MatSnackBar, MatSnackBarRef } from '@angular/material/snack-bar';
import { DestroyRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { SaveConfirmationComponent } from '../confirmation/save/save-confirmation.component';
import { NEW_EMPLOYEE_GROUPS } from '../../config/employee.constants';
import { OverlayModule } from '@angular/cdk/overlay';
import { A11yModule } from '@angular/cdk/a11y';

@Component({
  selector: 'app-employee-form',
  templateUrl: './employee-form.component.html',
  styleUrl: './employee-form.component.css',
  imports: [ReactiveFormsModule, RouterLink, OverlayModule, A11yModule],
})
export class EmployeeFormComponent implements OnChanges {
  readonly employee = input<Employee>();

  readonly confirmed = output<Employee>();

  private readonly fb = inject(FormBuilder);
  private readonly toast = inject(MatSnackBar);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly confirming = signal(false);

  private confirmation?: MatSnackBarRef<SaveConfirmationComponent>;

  constructor() {
    this.destroyRef.onDestroy(() => this.confirmation?.dismiss());
  }

  readonly maxBirthDateTime = `${formatDate(new Date(), 'yyyy-MM-dd', 'id-ID')}T23:59`;

  protected readonly groupSearch = signal('');

protected readonly filteredGroups = computed(() => {
  const groups = new Set<string>(NEW_EMPLOYEE_GROUPS);
  const currentGroup = this.employee()?.group;

  if (currentGroup) {
    groups.add(currentGroup);
  }

  const keyword = this.groupSearch().trim().toLowerCase();

  return [...groups]
    .filter(group => group.toLowerCase().includes(keyword))
    .sort();
  });

  protected readonly groupPanelOpen = signal(false);

  protected openGroupPanel(): void {
    this.groupSearch.set('');
    this.groupPanelOpen.set(true);
  }

  protected selectGroup(group: string): void {
    const control = this.form.controls.group;

    control.setValue(group);
    control.markAsDirty();
    this.closeGroupPanel();
  }

  protected closeGroupPanel(): void {
    this.groupPanelOpen.set(false);
    this.form.controls.group.markAsTouched();
  }

  protected readonly statuses = ['Active', 'Inactive'] as const;

  readonly form = this.fb.nonNullable.group({
    username: ['',[ Validators.required,Validators.minLength(3),Validators.pattern(/^[a-zA-Z0-9._-]+$/),],],
    firstName: ['',[ Validators.required,Validators.pattern(/\S/),],],
    lastName: ['',[ Validators.required,Validators.pattern(/\S/),],],
    email: ['',[ Validators.required,Validators.email,],],
    birthDate: ['',[ Validators.required, this.maxDateValidator(this.maxBirthDateTime)],],
    basicSalary: [0,[ Validators.required,Validators.min(0),],],
    status: ['Active', Validators.required,],
    group: ['',Validators.required,],
    description: ['', Validators.required,],
  });

  ngOnChanges(): void {
    this.groupSearch.set('');
    this.confirmation?.dismiss();
    const current = this.employee();
    this.form.reset();
    if (current) {
      this.form.patchValue({
        ...current,
        birthDate: this.toLocalDateTime(current.birthDate),
        description: current.description.slice(0, 10),
      });
    }
  }

  protected requestSave(): void {
    if (this.confirming()) return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.toast.open('Periksa kembali kolom yang wajib diisi.', 'Tutup', { duration: 4000 });
      return;
    }
    const value = this.form.getRawValue();
    const currentEmployee = this.employee();
    const employee: Employee = {
      ...value,
      id: currentEmployee?.id ?? crypto.randomUUID(),
      firstName: value.firstName.trim(),
      lastName: value.lastName.trim(),
      birthDate: this.toBirthDateIso(value.birthDate, currentEmployee?.birthDate),
      description: this.toIsoDate(value.description, currentEmployee?.description),
    };
    this.confirming.set(true);
    const ref = this.toast.openFromComponent(SaveConfirmationComponent, {
      data: employee.firstName + ' ' + employee.lastName,
      announcementMessage: 'Konfirmasi penyimpanan karyawan. Pilih Simpan atau Batal.',
      duration: 0,
    });
    this.confirmation = ref;
    ref.afterDismissed().pipe(takeUntilDestroyed(this.destroyRef)).subscribe(result => {
      this.confirmation = undefined;
      this.confirming.set(false);
      if (result.dismissedByAction) this.confirmed.emit(employee);
    });
  }

  private toIsoDate(value: string, original?: string): string {
    if (original && original.slice(0, 10) === value) return original;
    return new Date(
      `${value}T00:00:00.000Z`
    ).toISOString();
  }

  private toBirthDateIso(value: string, original?: string): string {
    if (original && this.toLocalDateTime(original) === value) {
      return original;
    }

    return new Date(value).toISOString();
  }

  private toLocalDateTime(isoValue: string): string {
    return formatDate(isoValue, "yyyy-MM-dd'T'HH:mm", 'id-ID');
  }

  getStatusString(status: string): string {

    if (status === 'Active') {
      return 'Aktif'
    }

    else if (status === 'Inactive') {
      return 'Nonaktif'
    }

    return '-'

   }

  private maxDateValidator(maxDate: string): ValidatorFn {
    return (control) => {
      const value: unknown = control.value;

      if (typeof value !== 'string' || !value) {
        return null;
      }

      return value > maxDate
        ? { maxDate: true }
        : null;
      };
  }

  protected hasError(name: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[name];
    return control.invalid && control.touched;
  }
}
