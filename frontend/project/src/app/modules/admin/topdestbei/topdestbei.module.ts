import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import { FuseAlertModule } from '@fuse/components/alert-old';
import { FuseCardModule } from '@fuse/components/card-old';
import { MatButtonModule } from '@angular/material/button';
import { TopdestbeiComponent } from './topdestbei.component';
import { topdestbeiRoutes } from './topdestbei.routing';
import { MatPaginatorModule } from '@angular/material/paginator';

@NgModule({
  declarations: [
    TopdestbeiComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(topdestbeiRoutes),
    FuseAlertModule,
    MatIconModule,
    FuseCardModule,
    MatButtonModule,
    MatPaginatorModule
  ],
  providers: []
})
export class TopdestbeiModule { }
