import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import { FuseAlertModule } from '@fuse/components/alert-old';
import { FuseCardModule } from '@fuse/components/card-old';
import { MatButtonModule } from '@angular/material/button';
import { ServicesComponent } from './services.component';
import { servicesRoutes } from './services.routing';

@NgModule({
  declarations: [
    ServicesComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(servicesRoutes),
    FuseAlertModule,
    MatIconModule,
    FuseCardModule,
    MatButtonModule
  ],
  providers: []
})
export class ServicesModule { }
