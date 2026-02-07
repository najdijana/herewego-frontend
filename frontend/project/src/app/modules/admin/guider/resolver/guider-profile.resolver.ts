import { Injectable, Self } from '@angular/core';
import {
  Router, Resolve,
  RouterStateSnapshot,
  ActivatedRouteSnapshot,
  ActivatedRoute
} from '@angular/router';
import { Guiders } from 'app/shared/models/guiders.interface';
import { AbstractFirestoreDocResolver } from 'app/shared/services/abstracts/AbstractFirestoreDocResolver';
import { GuiderService } from '../services/guider-profile.service';

@Injectable()
export class GuiderProfileResolver extends AbstractFirestoreDocResolver<Guiders> {

  constructor(route: ActivatedRoute, router: Router, @Self() service: GuiderService) {
    super(router, service);
  }
}
