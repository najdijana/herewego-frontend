import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import { FuseAlertModule } from '@fuse/components/alert-old';
import { FuseCardModule } from '@fuse/components/card-old';
import { MatButtonModule } from '@angular/material/button';
import { TopdestjbeilComponent } from './topdestjbeil.component';
import { topdestjbeilRoutes } from './topdestjbeil.routing';
import { MatPaginatorModule } from '@angular/material/paginator';

@NgModule({
  declarations: [
    TopdestjbeilComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(topdestjbeilRoutes),
    FuseAlertModule,
    MatIconModule,
    FuseCardModule,
    MatButtonModule,
    MatPaginatorModule
  ],
  providers: []
})
export class TopdestjbeilModule { }
