import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router, UrlTree } from '@angular/router';
import { Observable, of } from 'rxjs';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { map, take, switchMap, tap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class ProfileGuard implements CanActivate {
  constructor(
    private afAuth: AngularFireAuth,
    private firestore: AngularFirestore,
    private router: Router
  ) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean | UrlTree> {
    return this.afAuth.authState.pipe(
      take(1),
      switchMap(user => {
        if (user) {
          const routeUserId = route.paramMap.get('id');
          return of(user.uid === routeUserId).pipe(
            tap(isMatch => {
              if (!isMatch) {
                this.router.navigate(['/home']);
              }
            })
          );
        } else {
          this.router.navigate(['/home']);
          return of(false);
        }
      })
    );
  }
}
