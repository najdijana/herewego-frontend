import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import { SignInComponent } from './sign-in.component';
import { authSignInRoutes } from './sign-in.routing';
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
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { BrowserModule } from '@angular/platform-browser';


@NgModule({
  declarations: [
    SignInComponent
  ],
  imports: [
    RouterModule.forChild(authSignInRoutes),
    CommonModule,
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
  ],
  exports: [
    SignInComponent,
  ]
})
export class AuthSignInModule {
}
