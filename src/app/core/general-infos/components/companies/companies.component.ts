import { Component, EventEmitter, OnInit, Output, Self } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Sort } from 'src/app/shared/models/generic-sort.model';
import { TableColumn } from 'src/app/shared/models/table/table-column.model';
import { TableRow } from 'src/app/shared/models/table/table-row.model';
import { PaginatedDataSource } from 'src/app/shared/types/data-source/paginated-data-source';
import { Company } from '../../../models/general-infos/company.model';
import { CompaniesService } from '../../services/companies.service';

const initialSort: Sort<Company> = { active: 'code', direction: 'desc' };
@Component({
  selector: 'app-companies',
  templateUrl: './companies.component.html',
  styleUrls: ['./companies.component.scss'],
  providers: [
    {
      provide: PaginatedDataSource,
      useFactory: (companiesService: CompaniesService) =>
        new PaginatedDataSource<Company>(
          (request, query) => companiesService.getCompanies(request, query),
          initialSort
        ),
      deps: [CompaniesService]
    },
  ],
})
export class CompaniesComponent implements OnInit {
  public companiesTableQueryForm: FormGroup;
  public tableColumns: TableColumn[] = [
    {
      columnDef: 'code',
      header: 'Id',
    },
    {
      columnDef: 'name',
      header: 'Designation',
      options: {
        rich: 4,
      },
    },
    {
      columnDef: 'actionsButton',
      header: '',
    },
  ];

  public tableRows: TableRow[] = [];

  @Output() company: EventEmitter<Company> = new EventEmitter();
  constructor(
    @Self() private dataSource: PaginatedDataSource<Company>,
    private formBuilder: FormBuilder
  ) {
    this.companiesTableQueryForm = this.initiateFormBuilder();
  }

  ngOnInit() {}
  public onEditElement(company: Company): void {
    this.company.emit(company);
  }

  public onSubmit(): void {
    if (this.companiesTableQueryForm.valid) {
      this.dataSource.filterBy(this.companiesTableQueryForm.value);
    }
  }

  private initiateFormBuilder(): FormGroup {
    return this.formBuilder.group({
      code: [''],
      name: [''],
    });
  }
}
