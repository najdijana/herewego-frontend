import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {packageRoutes } from './packages.routing';
import { RouterModule } from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { PackagesComponent } from './packages.component';
import { MatPaginatorModule } from '@angular/material/paginator';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSliderModule } from '@angular/material/slider';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { MatSidenavModule } from '@angular/material/sidenav'; 


import {} from '@fuse/components/drawer'
import { PackageService } from './service/package.service';
import { PackageResolver } from './resolver/package.resolver';
import { BookingDialogComponent } from './booking-dialog/booking-dialog.component';
import { MatDialogModule } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { FuseAlertModule } from '@fuse/components/alert-old';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { BrowserModule } from '@angular/platform-browser';
import { ReviewDialogComponent } from './review-dialog/review-dialog.component';



@NgModule({
  declarations: [
    PackagesComponent,
    BookingDialogComponent,
    ReviewDialogComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(packageRoutes),
    MatIconModule,
    MatButtonModule,
    MatPaginatorModule,
    FormsModule,
    MatInputModule, 
    MatFormFieldModule,
    MatSliderModule,
    MatSelectModule,
    MatOptionModule,
    MatSidenavModule,
    MatDialogModule,
    MatProgressSpinnerModule,
    FuseAlertModule,
  ],
  providers: [PackageService,PackageResolver]
})
export class PackagesModule { }

