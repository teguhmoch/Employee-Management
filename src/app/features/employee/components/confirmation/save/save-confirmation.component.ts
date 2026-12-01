import { Component, inject } from "@angular/core";
import { MAT_SNACK_BAR_DATA, MatSnackBarRef } from '@angular/material/snack-bar';

@Component({
  templateUrl: './save-confirmation.component.html'
})

export class SaveConfirmationComponent {

  protected readonly name = inject<string>(MAT_SNACK_BAR_DATA);
  protected readonly ref = inject(MatSnackBarRef<SaveConfirmationComponent>);

}
