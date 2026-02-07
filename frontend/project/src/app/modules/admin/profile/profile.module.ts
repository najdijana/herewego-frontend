import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatRadioModule } from '@angular/material/radio'; // Import MatRadioModule for radio button components

import { ProfileComponent } from './profile.component';
import { profileRoutes } from './profile.routing';
import { ProfileResolver } from './profile.resolver';
import { UserService } from 'app/shared/services/user.service';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { HttpClientModule } from '@angular/common/http';
import {MatProgressBarModule} from '@angular/material/progress-bar';
import { FuseAlertModule } from '@fuse/components/alert-old';

@NgModule({
  declarations: [
    ProfileComponent
  ],
  imports: [
    CommonModule,
    HttpClientModule ,
    RouterModule.forChild(profileRoutes), // Assuming you have defined 'profileRoutes' for routing
    FormsModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    ReactiveFormsModule,
    MatIconModule,
    MatSelectModule,
    MatRadioModule,
    MatSnackBarModule,
    MatProgressSpinnerModule,
    MatProgressBarModule,
    FuseAlertModule,
  ],
  providers: [ProfileResolver,UserService]
})
export class ProfileModule { }
