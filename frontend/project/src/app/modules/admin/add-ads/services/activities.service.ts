import { Injectable } from '@angular/core';
import { AngularFirestore, DocumentReference } from '@angular/fire/compat/firestore';
import { Activities } from 'app/shared/models/activities.interface';
import { AbstractFirestoreService } from 'app/shared/services/abstracts/AbstractFirestoreService';
import { AuthService } from 'app/shared/services/auth.service';
import { BehaviorSubject, Observable, from } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ActivitiesService extends AbstractFirestoreService<Activities> {
  onUserChanged$: BehaviorSubject<Activities> = new BehaviorSubject<Activities>(null);

  override COLLECTION = 'Activities';

  constructor(private afs: AngularFirestore, authService: AuthService) {
    super(authService);
  }

  add(activities: Activities): Observable<DocumentReference<unknown>> {
    return from(this.afs.collection<Activities>(this.COLLECTION).add(activities));
  }
  
  update(id: string, data: Partial<Activities>): Observable<void> {
    return from(this.afs.collection<Activities>(this.COLLECTION).doc(id).update(data));
  }
  getCollectionByField(field: string, value: any): Observable<Activities[]> {
    return this.afs.collection<Activities>(this.COLLECTION, ref => ref.where(field, '==', value)).valueChanges();
  }
  
  private _list: Activities;

  set list(value: Activities) {
    this._list = value;
    this.onUserChanged$.next(value);
  }
}
