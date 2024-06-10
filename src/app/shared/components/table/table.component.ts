import {
  ChangeDetectionStrategy,
  Component,
  ContentChildren,
  EventEmitter,
  Inject,
  Input,
  OnInit,
  Optional,
  Output,
  QueryList,
  ViewChild,
} from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { OverrideTableColumnDirective } from '../../directives/override-table-column/override-table-column.directive';
import { TableColumn } from '../../models/table/table-column.model';
import { OverrideTableColumnHeaderDirective } from '../../directives/override-table-column-header/override-table-column-header.directive';
import { PaginatedDataSource } from '../../types/data-source/paginated-data-source';
import { PaginationEndpoint } from '../../models/pagination-end-point.model';
import {
  InitialSortToken,
  PaginationEndPointToken,
} from './pagination-end-point-token';
import { Sort } from '../../models/generic-sort.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TableComponent<T> implements OnInit {
  /**
   * we will not be using the built-in MatTableDataSource because its designed for filtering, sorting and pagination of a client-side data array.
   * In most real app these are happened on server side.
   */
  @Input() set data(value: Observable<T[]>) {
    if (!!value && !this.dataSource && !this.paginationEndPoint) {
      this.dataSource = new PaginatedDataSource<T>(value);
    }
  }
  @Output() matPaginator = new EventEmitter<MatPaginator>();
  @Output() matSort = new EventEmitter<MatSort>();
  @ContentChildren(OverrideTableColumnDirective)
  OverrideTableColumnDirs?: QueryList<OverrideTableColumnDirective>;
  @ContentChildren(OverrideTableColumnHeaderDirective)
  OverrideTableColumnHeaderDirs?: QueryList<OverrideTableColumnHeaderDirective>;
  columnDefs: Array<string> = [];
  private _tableColumns: Array<TableColumn> = [];
  constructor(
    @Optional() public dataSource: PaginatedDataSource<T>,
    @Optional()
    @Inject(PaginationEndPointToken)
    private paginationEndPoint: PaginationEndpoint<T>,
    @Optional()
    @Inject(InitialSortToken)
    initialSort: Sort<T>
  ) {
    if (!dataSource && paginationEndPoint) {
      this.dataSource = new PaginatedDataSource<T>(
        paginationEndPoint,
        initialSort
      );
    }
  }

  @Input() set tableColumns(value: Array<TableColumn>) {
    this._tableColumns = value;
    this.columnDefs = this._tableColumns.map((column) => column.columnDef);
  }
  get tableColumns() {
    return this._tableColumns;
  }
  @ViewChild(MatPaginator, { static: false }) set emitMatPaginator(
    value: MatPaginator
  ) {
    if (value) {
      this.dataSource.matPaginator = value;
    }
  }
  @ViewChild(MatSort, { static: false }) set emitMatSort(value: MatSort) {
    if (value) {
      this.dataSource.matSort = value;
    }
  }

  ngOnInit(): void {}
}
