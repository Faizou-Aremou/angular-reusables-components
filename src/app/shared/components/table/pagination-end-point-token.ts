import { InjectionToken } from '@angular/core';
import { PaginationEndpoint } from '../../models/pagination-end-point.model';
import { Sort } from '../../models/generic-sort.model';

export const PaginationEndPointToken = new InjectionToken<PaginationEndpoint<unknown>>('PaginationEndpoint');
export const InitialSortToken = new InjectionToken<Sort<unknown>>('InitialSortToken');