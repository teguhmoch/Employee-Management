import { Params } from '@angular/router';

export abstract class AbstractPageComponent {
    abstract pageTitle: string;

    abstract params?: Params;

    abstract queryParams?: Params;

    abstract id?: any;

}

export interface ParamsChanges {
    onParamsChanges(): void;
}

export interface QueryParamsChanges {
    onQueryParamsChanges(): void;
}

export interface ListenActivatedRouteData {
    listenActivatedRouteData(): void;
}
