import { ActionMenuClickAction } from './../models/action-menu.model';
import { CommonModule } from "@angular/common";
import { Component, EventEmitter, Input, OnInit, Output } from "@angular/core";
import { MatButtonModule } from "@angular/material/button";
import { NgIcon, provideIcons } from '@ng-icons/core';
import { heroEllipsisVertical, heroEye, heroPencil, heroTrash } from '@ng-icons/heroicons/outline';
import { MatMenuModule } from "@angular/material/menu";
import { MatTooltipModule } from "@angular/material/tooltip";
import { ActionsMenuEvent, ActionsMenu } from "../models/action-menu.model";

@Component({
  selector: 'app-actions-menu',
  providers: [provideIcons({ heroEllipsisVertical, heroEye, heroPencil, heroTrash })],
  templateUrl: './action-menu.component.html',
  imports: [
    CommonModule,
    MatMenuModule,
    NgIcon,
    MatButtonModule,
    MatTooltipModule
  ]
})

export class ActionsMenuComponent implements OnInit, ActionsMenu<any> {

  @Input() row?: any;
  @Input() data: any;

  @Input() withDetail: boolean = false;
  @Input() withEdit: boolean = false;
  @Input() disableDelete: boolean = false;

  @Output() actionSelected: EventEmitter<ActionsMenuEvent> = new EventEmitter<ActionsMenuEvent>();

  @Output() detail?: EventEmitter<any> = new EventEmitter<any>();
  @Output() remove?: EventEmitter<any> = new EventEmitter<any>();
  @Output() edit?: EventEmitter<any> = new EventEmitter<any>();

  ngOnInit(): void {

  }

  onActionSelected(action: ActionMenuClickAction): void {
    this.actionSelected.emit({
      data: this.data ? this.data : this.row,
      action,
    })
  }

  onDetail(data: any): void {
    this.detail?.emit(data);
  }

  onEdit(data: any): void {
    this.edit?.emit(data);
  }

  onRemove(data: any): void {
    this.remove?.emit(data);
  }

}
