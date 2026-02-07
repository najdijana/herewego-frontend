import { Injectable } from '@angular/core';
import { AngularFirestore, DocumentReference } from '@angular/fire/compat/firestore';
import { AngularFireStorage } from '@angular/fire/compat/storage';
import { from, Observable, BehaviorSubject } from 'rxjs';
import { Packages } from 'app/shared/models/packages.interface';
import { AbstractFirestoreService } from 'app/shared/services/abstracts/AbstractFirestoreService';
import { AuthService } from 'app/shared/services/auth.service';

@Injectable({ providedIn: 'root' })
export class PackageService extends AbstractFirestoreService<Packages> {
  onUserChanged$: BehaviorSubject<Packages> = new BehaviorSubject<Packages>(null);

  override COLLECTION = 'Packages';

  constructor(authService: AuthService, private afs: AngularFirestore) {
    super(authService);
  }

  // add(packages: Packages): Observable<DocumentReference<unknown>> {
  //   return from(
  //     this.afs
  //       .collection<Packages>(this.COLLECTION)
  //       .add(packages)
  //       .then((ref) => ref as DocumentReference<unknown>)
  //   );
  // }
  add(accommodation: Packages): Observable<DocumentReference<unknown>> {
    return from(this.afs.collection<Packages>(this.COLLECTION).add(accommodation));
  }
  
  update(id: string, data: Partial<Packages>): Observable<void> {
    return from(this.afs.collection<Packages>(this.COLLECTION).doc(id).update(data));
  }

  private _list: Packages;

  set list(value: Packages) {
    this._list = value;
    this.onUserChanged$.next(value);
  }
}
