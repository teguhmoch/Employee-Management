import { NgModule } from "@angular/core";
import { EmployeeListComponent } from "./components/employee-list/employee-list.component";
import { EmployeeIndexPageComponent } from "./employee-index-page/employee-index-page.component";
import { EmployeeRoutingModule } from "./employee.routing";

@NgModule({
  imports: [
    EmployeeRoutingModule,
    EmployeeIndexPageComponent
  ]
})

export class EmployeeModule {}
