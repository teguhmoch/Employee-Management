import { Component, inject } from '@angular/core';
import { MAT_SNACK_BAR_DATA, MatSnackBarRef } from '@angular/material/snack-bar';

@Component({
  templateUrl: './delete-confirmation.component.html',
})
export class DeleteConfirmationComponent {
  protected readonly name = inject<string>(MAT_SNACK_BAR_DATA);
  protected readonly ref = inject(MatSnackBarRef<DeleteConfirmationComponent>);
}
