import { Injectable } from '@angular/core';
import { AngularFirestore, DocumentReference } from '@angular/fire/compat/firestore';
import { Restaurants } from 'app/shared/models/restaurants.interface';
import { AbstractFirestoreService } from 'app/shared/services/abstracts/AbstractFirestoreService';
import { AuthService } from 'app/shared/services/auth.service';
import { BehaviorSubject, Observable, from } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class RestaurantsService extends AbstractFirestoreService<Restaurants> {
  onUserChanged$: BehaviorSubject<Restaurants> = new BehaviorSubject<Restaurants>(null);

  override COLLECTION = 'Restaurants';

  constructor(private afs: AngularFirestore, authService: AuthService) {
    super(authService);
  }

  add(restaurant: Restaurants): Observable<DocumentReference<unknown>> {
    return from(this.afs.collection<Restaurants>(this.COLLECTION).add(restaurant));
  }
  
  update(id: string, data: Partial<Restaurants>): Observable<void> {
    return from(this.afs.collection<Restaurants>(this.COLLECTION).doc(id).update(data));
  }
  getCollectionByField(field: string, value: any): Observable<Restaurants[]> {
    return this.afs.collection<Restaurants>(this.COLLECTION, ref => ref.where(field, '==', value)).valueChanges();
  }
  
  private _list: Restaurants;

  set list(value: Restaurants) {
    this._list = value;
    this.onUserChanged$.next(value);
  }
}
