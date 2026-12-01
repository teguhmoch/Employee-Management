import { RouterModule, Routes } from "@angular/router";
import { EmployeeIndexPageComponent } from "./employee-index-page/employee-index-page.component";
import { NgModule } from "@angular/core";
import { EmployeeDetailPageComponent } from "./employee-detail-page/employee-detail-page.component";
import { EmployeeManagePageComponent } from "./employee-manage-page/employee-manage-page.component";

const routes: Routes = [
  {
    path: '',
    data: {
      pageTitle: 'Employee Management',
    },
    component: EmployeeIndexPageComponent
  },
  {
    path: 'manage',
    data: {
      pageTitle: 'Employee Management | MANAGE',
    },
    component: EmployeeManagePageComponent
  },
  { path: 'manage/:id',
    component: EmployeeManagePageComponent,
    data: {
      pageTitle: 'Employee Management | UPDATE',
    },
  },
  {
    path: ':id',
    data: {
      pageTitle: 'Employee Management | Detail',
    },
    component: EmployeeDetailPageComponent
  },

]

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})

export class EmployeeRoutingModule {}
