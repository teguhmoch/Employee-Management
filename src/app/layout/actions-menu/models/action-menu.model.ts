import { EventEmitter } from "@angular/core";

export type ActionMenuClickAction = 'add' | 'view' | 'update' | 'delete' | 'afterSubmit' | 'cancelSubmit';

export interface ActionsMenuEvent<TData = any, TAction = any> {
  action: TAction;
  data?: TData;
}

export interface ActionsMenu<T>{
  row?: any;
  data: any;
  withDetail: boolean;
  withEdit: boolean;
  disableDelete: boolean;

  actionSelected: EventEmitter<ActionsMenuEvent<T>>;

  detail?: EventEmitter<any>;
  remove?: EventEmitter<any>;
  edit?: EventEmitter<any>;
}
