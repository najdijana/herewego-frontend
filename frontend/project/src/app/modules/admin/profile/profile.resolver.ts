import { Injectable, Self } from '@angular/core';
import { ActivatedRoute, ActivatedRouteSnapshot, Resolve, Router, RouterStateSnapshot } from '@angular/router';
import { User } from 'app/shared/models/user.interface';
import { AbstractFirestoreDocResolver } from 'app/shared/services/abstracts/AbstractFirestoreDocResolver';
import { UserService } from 'app/shared/services/user.service';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class ProfileResolver extends AbstractFirestoreDocResolver<User> {

  constructor(route: ActivatedRoute, router: Router, @Self() service: UserService) {
    super(router, service);
  }
}

