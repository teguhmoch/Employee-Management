import { EventEmitter } from "@angular/core";
import { Sort, SortDirection } from "@angular/material/sort";

export interface TableSort {
  sortActive: string;

  sortDirection: SortDirection;

  sortOptions?: TableSortOptions;

  sortChange?: EventEmitter<TableSortOptions>;

  applySort?(options?: TableSortOptions): void;

  onSortChange(event: Sort): void;

}

export interface TableSortOptions {
  active: string;

  direction: SortDirection;
}
