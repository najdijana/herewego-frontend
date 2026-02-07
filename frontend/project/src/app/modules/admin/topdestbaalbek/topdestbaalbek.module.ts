import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import { FuseAlertModule } from '@fuse/components/alert-old';
import { FuseCardModule } from '@fuse/components/card-old';
import { MatButtonModule } from '@angular/material/button';
import { TopdestbaalbekComponent } from './topdestbaalbek.component';
import { topdestbaalbekRoutes } from './topdestbaalbek.routing';
import { MatPaginatorModule } from '@angular/material/paginator';

@NgModule({
  declarations: [
    TopdestbaalbekComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(topdestbaalbekRoutes),
    FuseAlertModule,
    MatIconModule,
    FuseCardModule,
    MatButtonModule,
    MatPaginatorModule
  ],
  providers: []
})
export class TopdestbaalbekModule { }
