import { Injectable } from "@angular/core";
import { SortDirection } from "@angular/material/sort";


@Injectable({
    providedIn: 'root'
})
export class HelpersService {

    parseSort(active: string, direction: SortDirection): string {
        return `${direction === 'asc' ? '+' : '-'}${active}`;
    }

}
