import { Injectable } from '@angular/core';
import { AngularFirestore, DocumentReference } from '@angular/fire/compat/firestore';
import { TopDest } from 'app/shared/models/topdest.interface';
import { AbstractFirestoreService } from 'app/shared/services/abstracts/AbstractFirestoreService';
import { AuthService } from 'app/shared/services/auth.service';
import { BehaviorSubject, Observable, from } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TopDestService extends AbstractFirestoreService<TopDest> {
  onUserChanged$: BehaviorSubject<TopDest> = new BehaviorSubject<TopDest>(null);

  override COLLECTION = 'TopDestinations';

  constructor(private afs: AngularFirestore, authService: AuthService) {
    super(authService);
  }

  add(accommodation: TopDest): Observable<DocumentReference<unknown>> {
    return from(this.afs.collection<TopDest>(this.COLLECTION).add(accommodation));
  }
  
  update(id: string, data: Partial<TopDest>): Observable<void> {
    return from(this.afs.collection<TopDest>(this.COLLECTION).doc(id).update(data));
  }
  
  private _list: TopDest;

  set list(value: TopDest) {
    this._list = value;
    this.onUserChanged$.next(value);
  }
}
