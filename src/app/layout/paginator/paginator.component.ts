import { BooleanInput, coerceBooleanProperty, coerceNumberProperty, NumberInput } from '@angular/cdk/coercion';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { CommonModule } from '@angular/common';
import {
    AfterViewInit,
    Component,
    EventEmitter,
    inject,
    Input,
    OnDestroy,
    OnInit,
    Output,
    signal,
    ViewChild,
} from '@angular/core';
import { MatPaginator, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { ReplaySubject, Subject, takeUntil } from 'rxjs';
@Component({
    selector: 'app-paginator',
    templateUrl: './paginator.component.html',
    imports: [
      MatPaginatorModule,
      CommonModule
    ]
})
export class PaginatorComponent implements OnInit, OnDestroy {

    @Input()
    get pageSize(): number { return this._pageSize; }
    set pageSize(value: NumberInput) {
        this._pageSize = coerceNumberProperty(value);
    }
    private _pageSize = 0;

    @Input()
    get pageIndex(): number { return this._pageIndex; }
    set pageIndex(value: NumberInput) {
        this._pageIndex = coerceNumberProperty(value);
    }
    private _pageIndex = 0;

    @Input()
    get hidePageSize(): boolean { return this._hidePageSize; }
    set hidePageSize(value: BooleanInput) {
        this._hidePageSize = coerceBooleanProperty(value);
    }
    private _hidePageSize: boolean = false;

    @Input()
    get length(): number { return this._length; }
    set length(value: NumberInput) {
        this._length = coerceNumberProperty(value);
    }
    private _length = 0;

    @Output() pageChange: EventEmitter<PageEvent> = new EventEmitter<PageEvent>();

    pageSizeOptions = [20, 40, 80];
    pageChange$: ReplaySubject<PageEvent> = new ReplaySubject<PageEvent>();
    pageLength$: ReplaySubject<number> = new ReplaySubject<number>();

    protected unsubs$: Subject<null> = new Subject<null>();

    protected readonly isHandset = signal(false);

    private breakpointObserver = inject(BreakpointObserver);

    constructor() {
        this.breakpointObserver
        .observe([Breakpoints.HandsetLandscape, Breakpoints.HandsetPortrait])
        .pipe(takeUntil(this.unsubs$))
        .subscribe((result) => {
            this.isHandset.set(result.matches);
        });
    }

    ngOnInit(): void {
        this.pageLength$.subscribe((length) => {
            this.length = length;
        });
        this.pageChange$.next({ pageIndex: this.pageIndex, pageSize: this.pageSize, length: 0 });
    }

    ngOnDestroy(): void {
        this.pageLength$.unsubscribe();
        this.unsubs$.next(null);
        this.unsubs$.unsubscribe();
    }

    onPageChange(event: PageEvent): void {
        this.pageChange$.next(event);
        this.pageChange.emit(event);
    }
}
