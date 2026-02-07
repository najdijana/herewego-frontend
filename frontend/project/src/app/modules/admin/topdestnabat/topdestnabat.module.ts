import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import { FuseAlertModule } from '@fuse/components/alert-old';
import { FuseCardModule } from '@fuse/components/card-old';
import { MatButtonModule } from '@angular/material/button';
import { TopdestnabatComponent } from './topdestnabat.component';
import { topdestnabatRoutes } from './topdestnabatrouting';
import {  MatPaginatorModule } from '@angular/material/paginator';

@NgModule({
  declarations: [
    TopdestnabatComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(topdestnabatRoutes),
    FuseAlertModule,
    MatIconModule,
    FuseCardModule,
    MatButtonModule,
    MatPaginatorModule
  ],
  providers: []
})
export class TopdestnabatModule { }
