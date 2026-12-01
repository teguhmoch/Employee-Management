import { EventEmitter } from '@angular/core';

export interface TableFilter<TOptions, TEvent = any> {
    filterOptions: TOptions;

    filterChange: EventEmitter<TEvent>;

    onFilterChange(event: TEvent): void;
}
