import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import { ForgetPassComponent } from './forget-pass.component';
import { authForgotPasswordRoutes } from './forgot-pass.routing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FuseAlertModule } from '@fuse/components/alert-old';
import {MatSnackBarModule} from '@angular/material/snack-bar';


@NgModule({
  declarations: [
    ForgetPassComponent
  ],
  imports: [
    RouterModule.forChild(authForgotPasswordRoutes),
    FormsModule,
    CommonModule,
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
    MatSnackBarModule
    ],
    exports: [
      ForgetPassComponent,
    ]
})
export class AuthForgotPasswordModule {
}
