import { Injectable } from '@angular/core';
import { Observable, delay, map, of } from 'rxjs';
import { PageRequest } from 'src/app/shared/models/page-request.model';
import { Page } from 'src/app/shared/models/page.model';
import { Role } from '../../models/general-infos/role.model';

@Injectable({
  providedIn: 'root',
})
export class RolesService {
  constructor() {}

  public getRoles(): Observable<Role[]> {
    console.log('page role request');
    return of([
      {
        code: '001',
        name: 'Agnidé',
        description: 'Front-end developper',
      },
      {
        code: '002',
        name: 'Faizou',
        description: 'Programmer',
      },
    ]).pipe(
      delay(500),
      map((roles) => this.adaptToRoles(roles))
    );
  }

  private adaptToRoles(roles: Role[]): Role[] {
    const actionnableData = roles.map((company) => {
      return { ...company, actionsButton: '' };
    });
    return actionnableData;
  }
}
