import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {error404Routes } from './error404.routing';
import { RouterModule } from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import { FuseAlertModule } from '@fuse/components/alert-old';
import { FuseCardModule } from '@fuse/components/card-old';
import { MatButtonModule } from '@angular/material/button';
import { MatPaginatorModule } from '@angular/material/paginator';
import { Error404Component } from './error404.component';



@NgModule({
  declarations: [
   Error404Component
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(error404Routes),
    FuseAlertModule,
    MatIconModule,
    FuseCardModule,
    MatButtonModule,
    MatPaginatorModule,
  ],
  providers: []
})
export class Error404Module { }

