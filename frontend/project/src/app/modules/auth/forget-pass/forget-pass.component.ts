import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { NgForm, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FuseAlertType } from '@fuse/components/alert-old';
import { FuseLoadingService } from '@fuse/services/loading-old';
import { User } from 'app/shared/models/user.interface';
import { AuthService } from 'app/shared/services/auth.service';
import { UserService } from 'app/shared/services/user.service';
import { QuerySnapshot } from 'firebase/firestore';
import { map, take } from 'rxjs';

@Component({
  selector: 'app-forget-pass',
  templateUrl: './forget-pass.component.html',
  styleUrls: ['./forget-pass.component.scss']
})
export class ForgetPassComponent implements OnInit {

  email : string;
  @Output() signInRequested = new EventEmitter<void>();
  @ViewChild('signInNgForm') signInNgForm: NgForm;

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

  constructor(private auth : AuthService,
    private snackbar: MatSnackBar,
    private userService:UserService,
    private _formBuilder: UntypedFormBuilder,
    private _afa: AngularFireAuth,
    private dialogRef: MatDialogRef<ForgetPassComponent>,
    private _fuseLoadingService: FuseLoadingService) { }

  ngOnInit(): void {
    this.signInForm = this._formBuilder.group({
      email: [null, [Validators.required, Validators.email]],
  });  }

  async checkIfEmailExists(email) {
    return this.userService.collection((ref) => ref.where('email', '==', email)).get()
    .pipe(
      take(1),
      map(res => res.size > 0)
    ).toPromise();  }


  forgotPassword() {
    console.log('reset pass');
    if (this.signInForm.invalid) {
      return;
    }
    this.signingIn = true;
    // Disable the form
    this.signInForm.disable();
    // Hide the alert
    this.showAlert = false;
    this._fuseLoadingService.show();

    this.email=this.signInForm.get('email').value;

    this.checkIfEmailExists(this.email).then(emailExists => {
      if(!emailExists){
        this.alert = {
              type: 'error',
              message: 'Email does not exist. Please Try Again!'
            };
          // Show the alert
          this.showAlert = true;
          this.signInForm.enable();
          this.signingIn = false
          return;
      }
      else{
        this._afa.sendPasswordResetEmail(this.email).then((res)=>{
          //this.auth.authUser.email=this.email;
          console.log("res",res);
          
          this.dialogRef.close('CONTINUE');
          this.snackbar.open(`The link has been sent to ${this.email}`, 'OK', {
            duration: 2000,
        });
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
              message: 'Email does not exist. Please Try Again!'
            };
          // Show the alert
          this.showAlert = true;
          this._fuseLoadingService.hide();
      })
      .finally(() => this.signingIn = false);
      }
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
  
}
