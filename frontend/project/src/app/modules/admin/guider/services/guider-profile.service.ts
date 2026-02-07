import { Injectable } from '@angular/core';
import { Guiders } from 'app/shared/models/guiders.interface';
import { AbstractFirestoreService } from 'app/shared/services/abstracts/AbstractFirestoreService';
import { AuthService } from 'app/shared/services/auth.service';
import { BehaviorSubject } from 'rxjs';


@Injectable()
export class GuiderService extends AbstractFirestoreService<Guiders> {

  onUserChanged$: BehaviorSubject<Guiders> = new BehaviorSubject<Guiders>(null);

    override COLLECTION = 'guiders';

    constructor(authService: AuthService) {
        super(authService);
  }

    private _list: Guiders;

    set list(value: Guiders) {
        this._list = value;
        this.onUserChanged$.next(value);
    }
}