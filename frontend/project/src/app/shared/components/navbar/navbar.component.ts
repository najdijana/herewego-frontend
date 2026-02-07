import { ChangeDetectionStrategy, ChangeDetectorRef, Component, HostListener, OnDestroy, OnInit, ViewEncapsulation } from '@angular/core';
import {MatDialog} from '@angular/material/dialog';
import { User } from '../../models/user.interface';
import { AuthDialogComponent } from 'app/modules/auth/auth-dialog/auth-dialog.component';
import { SignInComponent } from 'app/modules/auth/sign-in/sign-in.component';
import { AuthService } from 'app/shared/services/auth.service';
import { Observable, Subject, filter, map, takeUntil } from 'rxjs';
import { UserService } from 'app/shared/services/user.service';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
  encapsulation: ViewEncapsulation.None,
  //changeDetection: ChangeDetectionStrategy.OnPush
})
export class NavbarComponent implements OnInit,OnDestroy {

  private _unsubscribeAll: Subject<any> = new Subject<any>();
  scrolled: boolean = false;
  user: User;
  activeLink: string;

  @HostListener('window:scroll', ['$event'])
  onWindowScroll(event) {
    // Set scrolled to true when user scrolls beyond a certain point
    this.scrolled = window.scrollY > 50;
  }

  constructor(
    private router: Router,
    public auth:AuthService,
    //private _changeDetectorRef: ChangeDetectorRef,
    private dialog: MatDialog){
    }

  

  shouldDisplayHeroHeader(): boolean {
    return this.router.url.includes('/home');
  }
  shouldDisplayPackagesHeader(): boolean {
    // Check if the current route is /packages
    return this.router.url.includes('/packages')&&!this.router.url.includes('/details');
  }
  shouldDisplayActivitiesHeader(): boolean {
    // Check if the current route is /packages
    return this.router.url.includes('/activities');
  }
  shouldDisplayRestoHeader(): boolean {
    // Check if the current route is /packages
    return this.router.url.includes('/restaurants');
  }
  shouldDisplayAccomodationsHeader(): boolean {
    // Check if the current route is /packages
    return this.router.url.includes('/accommodations');
  }
  shouldDisplayTranspHeader(): boolean {
    // Check if the current route is /packages
    return this.router.url.includes('/transportation');
  }
  shouldDisplayDest(): boolean {
    // Check if the current route is /packages
    return this.router.url.includes('/destinations');
  }


  ngOnInit(): void {
    this.auth.firestoreUser$.pipe(takeUntil(this._unsubscribeAll)).subscribe(firebaseUser => {
      console.log('classy component -> firebaseUser ->', firebaseUser);
      this.user = firebaseUser;
    });
    this.router.events
    .pipe(
      filter(event => event instanceof NavigationEnd),
      takeUntil(this._unsubscribeAll)
    )
    .subscribe((event: any) => {
      this.activeLink = event.urlAfterRedirects;
    });

    // Initial active link setup
    this.activeLink = this.router.url;
  }

  isActive(link: string): boolean {
    return this.activeLink === link;
  }

  signIn(){
    console.log("hello");
    const dialogRef = this.dialog.open(AuthDialogComponent, {
      width: '30%',
      //height: '95%'
  });
  
  dialogRef.afterClosed().pipe(map(result => result === 'CONTINUE')).subscribe((value) => {
        if (value) {
            console.log('confirmed');
        } else {
            console.log('not confirmed');
        }
    });
  }

  logout(){
    this.auth.logout();
    //this._changeDetectorRef.markForCheck();
  }
  /**
 * On destroy
 */
  ngOnDestroy(): void {
    // Unsubscribe from all subscriptions
    this._unsubscribeAll.next(null);
    this._unsubscribeAll.complete();
  }
  
}
