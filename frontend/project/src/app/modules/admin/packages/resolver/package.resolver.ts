import { Injectable, Self } from '@angular/core';
import { ActivatedRoute, ActivatedRouteSnapshot, Resolve, Router, RouterStateSnapshot } from '@angular/router';
import { Packages } from 'app/shared/models/packages.interface';
import { User } from 'app/shared/models/user.interface';
import { AbstractFirestoreDocResolver } from 'app/shared/services/abstracts/AbstractFirestoreDocResolver';
import { UserService } from 'app/shared/services/user.service';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { PackageService } from '../service/package.service';

@Injectable()
export class PackageResolver extends AbstractFirestoreDocResolver<Packages> {

  constructor(route: ActivatedRoute, router: Router, @Self() service: PackageService) {
    super(router, service);
  }
}

