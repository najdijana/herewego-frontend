import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import { FuseAlertModule } from '@fuse/components/alert-old';
import { FuseCardModule } from '@fuse/components/card-old';
import { MatButtonModule } from '@angular/material/button';
import { TopdestakkarComponent } from './topdestakkar.component';
import { topdestakkarRoutes } from './topdestakkar.routing';
import {  MatPaginatorModule } from '@angular/material/paginator';

@NgModule({
  declarations: [
    TopdestakkarComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(topdestakkarRoutes),
    FuseAlertModule,
    MatIconModule,
    FuseCardModule,
    MatButtonModule,
    MatPaginatorModule
  ],
  providers: []
})
export class TopdestakkarModule { }
