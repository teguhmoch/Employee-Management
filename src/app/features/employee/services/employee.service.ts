import { Injectable } from "@angular/core";
import { Employee } from "../models/employee.model";
import { MOCK_EMPLOYEES } from "./employee.mock-data";

const storageKey = 'employee-management.created-employees.v1';
type SessionRow = Employee | { id: string; deleted: true };

@Injectable({ providedIn: 'root' })

export class EmployeeService {

  private savedRows(): SessionRow[] {
    return JSON.parse(sessionStorage.getItem(storageKey) ?? '[]');
  }

  list(): readonly Employee[] {
    // return mockData + created data + updated data onsaved rows + updated data after delete
    const byId = new Map(MOCK_EMPLOYEES.map(row => [row.id, row]));
    for (const row of this.savedRows()) {
      if ('deleted' in row) {
        byId.delete(row.id);
      } else {
        byId.set(row.id, row);
      }
    }
    return [...byId.values()];
  }

  find(id: string | null): Employee | undefined {

    // return mockdata filter by id
    return this.list().find(employee => employee.id === id);
  }

  add(employee: Employee): boolean {

    // added creted data into local session
    if (this.find(employee.id)) return false;
    this.write(employee);
    return true;
  }

  update(employee: Employee): boolean {
    // if employee not NotFound Error, update not process
    if (!this.find(employee.id)) return false;
    this.write(employee);
    return true;
  }

  remove(id: string): boolean {
    if (!this.find(id)) return false;
    this.write({ id, deleted: true });
    return true;
  }

  private write(change: SessionRow): void {
    const rows = this.savedRows().filter(row => row.id !== change.id);
    sessionStorage.setItem(storageKey, JSON.stringify([...rows, change]));
  }


}
