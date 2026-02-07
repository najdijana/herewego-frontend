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


import {} from '@fuse/components/drawer'
import { AccommodationsComponent } from './accommodations.component';
import { accommodationsRoutes } from './accommodations.routing';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';


@NgModule({
  declarations: [
    AccommodationsComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(accommodationsRoutes),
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
    MatSlideToggleModule 
  ],
  providers: []
})
export class AccommodationsModule { }

