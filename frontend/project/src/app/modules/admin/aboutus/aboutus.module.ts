import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {aboutusRoutes } from './aboutus.routing';
import { RouterModule } from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import { FuseAlertModule } from '@fuse/components/alert-old';
import { FuseCardModule } from '@fuse/components/card-old';
import { MatButtonModule } from '@angular/material/button';
import { AboutusComponent } from './aboutus.component';
import { MatPaginatorModule } from '@angular/material/paginator';



@NgModule({
  declarations: [
    AboutusComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(aboutusRoutes),
    FuseAlertModule,
    MatIconModule,
    FuseCardModule,
    MatButtonModule,
    MatPaginatorModule,
  ],
  providers: []
})
export class AboutusModule { }

