import { PageEvent } from "@angular/material/paginator";

export interface TablePagination {
  assignPagination(data: PageEvent) : void;

  onPageChange(event: PageEvent): void;
}
