import { Injectable } from '@angular/core';
import { AngularFirestore, DocumentReference } from '@angular/fire/compat/firestore';
import { Accommodations } from 'app/shared/models/accommodations.interface';
import { AbstractFirestoreService } from 'app/shared/services/abstracts/AbstractFirestoreService';
import { AuthService } from 'app/shared/services/auth.service';
import { BehaviorSubject, Observable, from } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AccommodationService extends AbstractFirestoreService<Accommodations> {
  onUserChanged$: BehaviorSubject<Accommodations> = new BehaviorSubject<Accommodations>(null);

  override COLLECTION = 'Accomodation';

  constructor(private afs: AngularFirestore, authService: AuthService) {
    super(authService);
  }

  add(accommodation: Accommodations): Observable<DocumentReference<unknown>> {
    return from(this.afs.collection<Accommodations>(this.COLLECTION).add(accommodation));
  }
  
  update(id: string, data: Partial<Accommodations>): Observable<void> {
    return from(this.afs.collection<Accommodations>(this.COLLECTION).doc(id).update(data));
  }
  getCollectionByField(field: string, value: any): Observable<Accommodations[]> {
    return this.afs.collection<Accommodations>(this.COLLECTION, ref => ref.where(field, '==', value)).valueChanges();
  }
  
  
  private _list: Accommodations;

  set list(value: Accommodations) {
    this._list = value;
    this.onUserChanged$.next(value);
  }
}
