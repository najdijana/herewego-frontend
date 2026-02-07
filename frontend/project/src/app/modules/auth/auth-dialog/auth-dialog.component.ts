import { Component, OnInit } from '@angular/core';
import { trigger, state, style, animate, transition } from '@angular/animations';

@Component({
  selector: 'app-auth-dialog',
  template: `
  <div [@slideAnimation]="currentView">
  <app-sign-in *ngIf="currentView === 'signIn'" (signUpRequested)="toggleView('signUp')" (ForgotPassRequested)="toggleView('forgotPassword')"></app-sign-in>
  <app-sign-up *ngIf="currentView === 'signUp'" (signInRequested)="toggleView('signIn')"></app-sign-up>
  <app-forget-pass *ngIf="currentView === 'forgotPassword'" (signInRequested)="toggleView('signIn')"></app-forget-pass>
</div>
  `,
  animations: [
    trigger('slideAnimation', [
      state('signIn', style({ transform: 'translateX(0)', opacity: 1 })),
      state('signUp', style({ transform: 'translateX(0)', opacity: 1 })),
      state('forgotPassword', style({ transform: 'translateX(0)', opacity: 1 })),
      transition('signIn => signUp, signIn => forgotPassword, signUp => signIn, signUp => forgotPassword, forgotPassword => signIn, forgotPassword => signUp', [
        style({ transform: 'translateX(100%)', opacity: 0 }),
        animate('300ms ease-in-out')
      ]),
      transition('signUp => forgotPassword, signIn => forgotPassword, forgotPassword => signUp, forgotPassword => signIn', [
        style({ transform: 'translateX(-100%)', opacity: 0 }),
        animate('300ms ease-in-out')
      ])
    ])
  ]
})
export class AuthDialogComponent {
  showSignIn = true;

  currentView: 'signIn' | 'signUp' | 'forgotPassword' = 'signIn';

  toggleView(view: 'signIn' | 'signUp' | 'forgotPassword'): void {
    this.currentView = view;
  }
}
