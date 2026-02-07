import { Injectable } from '@angular/core';
import { AngularFirestore, DocumentReference } from '@angular/fire/compat/firestore';
import { Transportation } from 'app/shared/models/transportation.interface';
import { AbstractFirestoreService } from 'app/shared/services/abstracts/AbstractFirestoreService';
import { AuthService } from 'app/shared/services/auth.service';
import { BehaviorSubject, Observable, from } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TransportationService extends AbstractFirestoreService<Transportation> {
  onUserChanged$: BehaviorSubject<Transportation> = new BehaviorSubject<Transportation>(null);

  override COLLECTION = 'Transportation';

  constructor(private afs: AngularFirestore, authService: AuthService) {
    super(authService);
  }

  add(transportation: Transportation): Observable<DocumentReference<unknown>> {
    return from(this.afs.collection<Transportation>(this.COLLECTION).add(transportation));
  }
  
  update(id: string, data: Partial<Transportation>): Observable<void> {
    return from(this.afs.collection<Transportation>(this.COLLECTION).doc(id).update(data));
  }
  getCollectionByField(field: string, value: any): Observable<Transportation[]> {
    return this.afs.collection<Transportation>(this.COLLECTION, ref => ref.where(field, '==', value)).valueChanges();
  }
  
  private _list: Transportation;

  set list(value: Transportation) {
    this._list = value;
    this.onUserChanged$.next(value);
  }
}
