import { EventEmitter } from "@angular/core";
import { ActionsMenuEvent } from "../../../../layout/actions-menu/models/action-menu.model";
import { BehaviorSubject } from "rxjs";
import { MatTableDataSource } from "@angular/material/table";

export abstract class AbstractComponentTable<TData = any> {
  abstract actionSelected: EventEmitter<ActionsMenuEvent<any,any>>;

  abstract page: number;

  abstract limit: number;

  abstract displayedColumns: string[];

  abstract dataSource: MatTableDataSource<TData>;

  abstract dataTotal: number;

  abstract data$: BehaviorSubject<TData[]>;

  abstract getData(): void;

  abstract assignData(data: TData[]): void;

  abstract onActionSelected(event: ActionsMenuEvent<unknown, unknown>): void;

}
