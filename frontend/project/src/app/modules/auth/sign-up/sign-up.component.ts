import { ChangeDetectorRef, Component, EventEmitter, OnInit, Output } from '@angular/core';
import { ViewChild, ViewEncapsulation } from '@angular/core';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { NgForm, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { FuseAlertType } from '@fuse/components/alert-old';
import { FuseLoadingService } from '@fuse/services/loading-old';
import { AuthService } from 'app/shared/services/auth.service';

import { fuseAnimations } from '@fuse/animations';
import { SignInComponent } from '../sign-in/sign-in.component';
import {MatSnackBar} from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { UserService } from 'app/shared/services/user.service';
import { User } from 'app/shared/models/user.interface';

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.scss'],
  encapsulation: ViewEncapsulation.None,
  animations: fuseAnimations
})
export class SignUpComponent implements OnInit {

  @ViewChild('signInNgForm') signInNgForm: NgForm;
  @Output() signInRequested = new EventEmitter<void>();

  signInForm: UntypedFormGroup;

  alert: {
    type: FuseAlertType,
    message: string
  } = {
    type: 'success',
    message: ''
  };

  showAlert: boolean = false;
  signingIn: boolean;
  registeringWithGoogle: boolean;
  registeringWithFacebook: boolean;
  uid:any;

  constructor(private auth : AuthService,
    private usersService:UserService,
    private _afa: AngularFireAuth,
    private dialogRef: MatDialogRef<SignUpComponent>,
    private _fuseLoadingService: FuseLoadingService,
    private snackbar: MatSnackBar,
    public router : Router,
    private cdr: ChangeDetectorRef,
    private _formBuilder: UntypedFormBuilder) { }

  ngOnInit(): void {
    this.signInForm = this._formBuilder.group({
      displayName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
    });

    this.uid = this.usersService?.authService?.authUser?.uid;
    console.log("this.uid",this.uid);

  }
  
  signUp(): void {
    if (this.signInForm.invalid) {
      this.snackbar.open('Please check your entries', 'OK', {duration: 5000});
      return;
    }
    this.signingIn = true;

    // Disable the form
    this.signInForm.disable();

    // Hide the alert
    this.showAlert = false;

    const signUpData: { displayName: string; email: string; password: string } = this.signInForm.value;

    this._afa
        .createUserWithEmailAndPassword(signUpData?.email, signUpData?.password)
        .then((res) => {
            // Set the alert
            this.alert = {
                type: 'success',
                message: 'The registration has been successful! You will be redirected. Please be patient!'
            };
            // Show the alert
            this.showAlert = true;
            const data:User={
              uid:res?.user?.uid,
              email:res?.user?.email,
              displayName:signUpData.displayName
            }
            this.usersService.doc(data?.uid).set(data, {merge: true});
            res.user.sendEmailVerification();
            this.snackbar.open(`Comfirmation Email was sent uccessfully to ${data.email} `, 'OK', {duration: 5000});
            return Promise.all([res?.user?.updateProfile({displayName: signUpData.displayName})]);
        })
        .then((res) => {
          this.dialogRef.close('CONTINUE');
          // this.router.navigate(['/verify-email']);
          this.router.navigate(['/home']);

        })
        .catch((err) => {
          if (err.code === 'auth/email-already-in-use') {
            this.alert = {
                type: 'error',
                message: 'This email address is already in use. Please try another.'
            };
        } else {
            // General error handling
            this.alert = {
                type: 'error',
                message: 'Something went wrong. Please try again.'
            };
        }
            // Show the alert
            this.showAlert = true;
            // Re-enable the form
            this.signInForm.enable();
            // Reset the form
            this.signInNgForm.resetForm();
        })
        .finally(() => {
            this.signingIn = false;
        });
  }

  registerWithGoogle(): void {
    this.registeringWithGoogle = true;
    // Disable the form
    this.signInForm.disable();
    // Hide the alert
    this.showAlert = false;
    this.auth.googleSignIn()
        .then((res) => {
          // this.auth.updateUserData(res)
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