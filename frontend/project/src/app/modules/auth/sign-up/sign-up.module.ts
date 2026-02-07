import {NgModule} from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import {RouterModule} from '@angular/router';
import { SignUpComponent } from './sign-up.component';
import { authSignupRoutes } from './sign-up.routing';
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

@NgModule({
    declarations: [
        SignUpComponent
    ],
    imports: [
        RouterModule.forChild(authSignupRoutes),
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

    ],
    exports: [
        SignUpComponent,
    ]
})
export class AuthSignUpModule {
}
