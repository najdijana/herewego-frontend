import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import {MatIconModule} from '@angular/material/icon';
import {MatDialogModule} from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';
import { FuseAlertModule } from '@fuse/components/alert-old';
import { BrowserAnimationsModule, NoopAnimationsModule } from '@angular/platform-browser/animations';
import { BrowserModule } from '@angular/platform-browser';
import { AuthDialogComponent } from './auth-dialog.component';
import { SignInComponent } from '../sign-in/sign-in.component';
import { SignUpComponent } from '../sign-up/sign-up.component';
import { AuthSignInModule } from '../sign-in/sign-in.module';
import { AuthSignUpModule } from '../sign-up/sign-up.module';
import { AuthForgotPasswordModule } from '../forget-pass/forgot-pass.module';


@NgModule({
  declarations: [
    AuthDialogComponent,
  ],
  imports: [
    CommonModule,
    NoopAnimationsModule,
    FormsModule,
    MatIconModule,
    MatDialogModule,
    MatButtonModule,
    MatTooltipModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressSpinnerModule,
    ReactiveFormsModule,
    FuseAlertModule,
    BrowserAnimationsModule,
    BrowserModule,
    AuthSignInModule,  // Declare SignInComponent here
    AuthSignUpModule,  // Declare SignUpComponent here
    AuthForgotPasswordModule
  ]
})
export class AuthDialogModule {
}
