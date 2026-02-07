import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { guiderRoutes } from './guider-profile.routing';
import { MatIconModule } from '@angular/material/icon';
import { GuiderProfileComponent } from './guider-profile.component';
import { GuiderService } from '../services/guider-profile.service';
import { GuiderProfileResolver } from '../resolver/guider-profile.resolver';



@NgModule({
  declarations: [
    GuiderProfileComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(guiderRoutes),
    MatIconModule
  ],
  providers:[GuiderService,GuiderProfileResolver]
})
export class GuiderProfileModule { }
