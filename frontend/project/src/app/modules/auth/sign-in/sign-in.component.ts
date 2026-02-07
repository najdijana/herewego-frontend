import { Component, EventEmitter, OnInit, Output, ViewChild, ViewEncapsulation } from '@angular/core';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { NgForm, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { FuseAlertType } from '@fuse/components/alert-old';
import { FuseLoadingService } from '@fuse/services/loading-old';
import { AuthService } from 'app/shared/services/auth.service';
import { GoogleAuthProvider } from 'firebase/auth';
import { concatMap, delay, filter, firstValueFrom, of, retry, switchMap } from 'rxjs';
import firebase from 'firebase/compat/app';
import { fuseAnimations } from '@fuse/animations';
import { UserService } from 'app/shared/services/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sign-in',
  templateUrl: './sign-in.component.html',
  styleUrls: ['./sign-in.component.scss'],
  encapsulation: ViewEncapsulation.None,
  animations: fuseAnimations
})
export class  SignInComponent implements OnInit {

  @ViewChild('signInNgForm') signInNgForm: NgForm;
  @Output() signUpRequested = new EventEmitter<void>();
  @Output() ForgotPassRequested = new EventEmitter<void>();

  signInForm: UntypedFormGroup;

  alert: {
    type: FuseAlertType,
    message: string
  } = {
    type: 'success',
    message: ''
  };
  user:any;
  showAlert: boolean = false;
  signingIn: boolean;
  registeringWithGoogle: boolean;
  registeringWithFacebook: boolean;


  constructor(private auth : AuthService,
    private _afa: AngularFireAuth,
    private userService:UserService,
    private _router: Router,
    private dialogRef: MatDialogRef<SignInComponent>,
    private _fuseLoadingService: FuseLoadingService,
    private _formBuilder: UntypedFormBuilder) { }

  ngOnInit(): void {
    // Create the form
    this.signInForm = this._formBuilder.group({
        email: [null, [Validators.required, Validators.email]],
        password: [null, Validators.required]
    });
  }

login() {
  console.log('sign in');
  // Return if the form is invalid
  if (this.signInForm.invalid) {
      return;
  }
console.log("test auth",this.auth.authUser)
  this.signingIn = true;
  // Disable the form
  this.signInForm.disable();
  // Hide the alert
  this.showAlert = false;
  const signInData: {
      email: string;
      password: string
  } = this.signInForm.value as {
      email: string,
      password: string
  };
  this._fuseLoadingService.show();
  this._afa
      .signInWithEmailAndPassword(signInData?.email, signInData?.password)
      .then((res) => {
        console.log("res",res)
            // Check for email verification
            console.log("test auth",this.auth.authUser)


      if (!res.user?.emailVerified) {
        this.alert = {
          type: 'error',
          message: 'Please verify your email before logging in.'
        };
        this.showAlert = true;
        this._fuseLoadingService.hide();
        this.signInForm.enable();
        return null;
      }
       else{
        return res;
       }
       
      }).then((res)=>{
        if(res){
          this.auth.authUser=res?.user;
          this.auth.initFirestoreUserListener(res?.user);
          this.dialogRef.close('CONTINUE'); //closing the dialog
          console.log("Signed In successfully",this.auth.authUser,this.auth.firestoreUser);
        }
       
      })
      .catch((err: {
          a: any;
          message: string;
          code: string
      }) => {
          // Re-enable the form
          this.signInForm.enable();
          // Reset the form
          this.signInNgForm.resetForm();
          // Set the alert
          this.alert = {
              type: 'error',
              message: 'Email or Password does not exist. Please Try Again!'
            };
          // Show the alert
          this.showAlert = true;
          this._fuseLoadingService.hide();
      })
      .finally(() => this.signingIn = false);

}

registerWithGoogle(): void {
  this.registeringWithGoogle = true;
  // Disable the form
  this.signInForm.disable();
  // Hide the alert
  this.showAlert = false;
  this.auth.googleSignIn()
      .then((res) => {
        this.dialogRef.close('CONTINUE');
        console.log("authuser : ",this.auth.authUser)
        console.log("firestoreUser : ",this.auth.firestoreUser)
      })
      .catch((err) => {
          // Re-enable the form
          this.signInForm.enable();
          // Reset the form
          this.signInNgForm.resetForm();

          // Set the alert
          this.alert = {
              type: 'error',
              message: 'Something went wrong. Please try again'
          };
          // Show the alert
          this.showAlert = true;
          this._fuseLoadingService.hide();
      })
      .finally(() => this.registeringWithGoogle = false);
}
registerWithFacebook(): void {
  this.registeringWithFacebook = true;
  // Disable the form
  this.signInForm.disable();
  // Hide the alert
  this.showAlert = false;
  this.auth.facebookSignIn()
      .then((res) => {
        this.dialogRef.close('CONTINUE');
      })
      .catch((err) => {
          // Re-enable the form
          this.signInForm.enable();
          // Reset the form
          this.signInNgForm.resetForm();
          // Set the alert
          this.alert = {
              type: 'error',
              message: 'Something went wrong. Please try again. '
          };
          // Show the alert
          this.showAlert = true;
          this._fuseLoadingService.hide();
      })
      .finally(() => this.registeringWithFacebook = false);
}
}