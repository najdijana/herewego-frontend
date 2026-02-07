import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatPaginatorModule } from '@angular/material/paginator';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSliderModule } from '@angular/material/slider';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { MatSidenavModule } from '@angular/material/sidenav'; 

import { ReactiveFormsModule } from '@angular/forms';

import {} from '@fuse/components/drawer'
import { MatStepperModule } from '@angular/material/stepper';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatChipsModule } from '@angular/material/chips';
import { MatCardModule } from '@angular/material/card';
import { MatGridListModule } from '@angular/material/grid-list';
import { AddAdsComponent } from './add-ads.component';
import { addadsRoutes } from './add-ads.routing';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { AccommodationService } from './services/accommodation.service';

@NgModule({
  declarations: [
    AddAdsComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(addadsRoutes),
    MatStepperModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    MatCheckboxModule,
    MatSelectModule,
    ReactiveFormsModule,
    MatSlideToggleModule,
    MatChipsModule,
    MatIconModule,
    MatCardModule,
    MatGridListModule,
    MatSnackBarModule
  ],
  providers: [AccommodationService] ,
})
export class AddAdsdModule { }

