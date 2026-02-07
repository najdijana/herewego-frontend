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
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { GuiderComponent } from './guider.component';
import { guiderRoutes } from './guider.routing';
import { MatCardModule } from '@angular/material/card';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatDividerModule } from '@angular/material/divider';
import { MatListModule } from '@angular/material/list';
import { GuiderService } from './services/guider-profile.service';
import { GuiderProfileResolver } from './resolver/guider-profile.resolver';


@NgModule({
  declarations: [
    GuiderComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(guiderRoutes),
    MatCardModule,
    MatGridListModule,
    MatIconModule,
    MatButtonModule,
    MatListModule,
    MatDividerModule,
  ],
  providers: [GuiderService,GuiderProfileResolver]
})
export class GuiderModule { }

