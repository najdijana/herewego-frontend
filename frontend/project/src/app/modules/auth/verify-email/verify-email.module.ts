import {NgModule} from '@angular/core';
import { FormsModule } from '@angular/forms';
import {RouterModule} from '@angular/router';
import { VerifyEmailComponent } from './verify-email.component';
import { authVerifyEmailRoutes } from './verify-email.routing';
import { MatSnackBarModule } from '@angular/material/snack-bar';


@NgModule({
    declarations: [
        VerifyEmailComponent
    ],
    imports: [
        RouterModule.forChild(authVerifyEmailRoutes),
        FormsModule,
        MatSnackBarModule
    ]
})
export class AuthVerifyEmailModule {
}
