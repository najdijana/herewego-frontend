import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import { FuseAlertModule } from '@fuse/components/alert-old';
import { FuseCardModule } from '@fuse/components/card-old';
import { MatButtonModule } from '@angular/material/button';
import { PackagedetailsComponent } from './packagedetails.component';
import { packagedetailsRoutes } from './packagedetails.routing';
import { MatGridListModule } from '@angular/material/grid-list'; 
import { MatExpansionModule } from '@angular/material/expansion';
import { MatListModule } from '@angular/material/list';

import { MatCardModule } from '@angular/material/card';
import { MatStepperModule } from '@angular/material/stepper';
import { PackageResolver } from '../resolver/package.resolver';
import { ReviewService } from './service/reviews.service';

@NgModule({
  declarations: [
    PackagedetailsComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(packagedetailsRoutes),
    FuseAlertModule,
    MatIconModule,
    FuseCardModule,
    MatButtonModule,
    MatGridListModule,
    MatExpansionModule,
   /* MatListModule,*/
    MatCardModule,
    MatStepperModule
  ],
  providers: [PackageResolver,ReviewService]
})
export class PackageDetailsModule { }
