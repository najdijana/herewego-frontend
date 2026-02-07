// import { Injectable } from '@angular/core';
// import {
//   collection,
//   doc,
//   docData,
//   Firestore,
//   getDoc,
//   setDoc,
//   updateDoc,
// } from '@angular/fire/firestore';
// import { Packages } from 'app/shared/models/packages.interface';
// import { AbstractFirestoreService } from 'app/shared/services/abstracts/AbstractFirestoreService';
// import { AuthService } from 'app/shared/services/auth.service';
// import { BehaviorSubject, filter, from, map, Observable, of, switchMap } from 'rxjs';


// @Injectable()
// export class PackageService extends AbstractFirestoreService<Packages> {

//   onUserChanged$: BehaviorSubject<Packages> = new BehaviorSubject<Packages>(null);

//     override COLLECTION = 'Packages';

//     constructor(authService: AuthService) {
//         super(authService);
//   }

//     private _list: Packages;

//     set list(value: Packages) {
//         this._list = value;
//         this.onUserChanged$.next(value);
//     }
// }