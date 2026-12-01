import { Component, inject} from "@angular/core";
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { map } from "rxjs";
import { EmployeeDetailComponent } from "../components/employee-detail/employee-detail.component";
import { toSignal } from "@angular/core/rxjs-interop";
import { EmployeeService } from "../services/employee.service";

@Component({
  templateUrl: './employee-detail-page.component.html',
  imports: [
    EmployeeDetailComponent,
    RouterLink
]
})
export class EmployeeDetailPageComponent  {

  private readonly employeeService = inject(EmployeeService);
  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);

  // get data employee pay id from params
  protected readonly employee = toSignal(
    this.activatedRoute.paramMap.pipe(
      map(params => {
        const id = params.get('id');
        return this.employeeService.find(id);
      })
    )
  )
}
