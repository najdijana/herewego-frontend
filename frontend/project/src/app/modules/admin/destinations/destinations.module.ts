import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

import {} from '@fuse/components/drawer'

import { MatCardModule } from '@angular/material/card';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatDividerModule } from '@angular/material/divider';
import { MatListModule } from '@angular/material/list';

import { destinationsRoutes } from './destinations.routing';
import { DestinationsComponent } from './destinations.component';


@NgModule({
  declarations: [
    DestinationsComponent,
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(destinationsRoutes),
    MatCardModule,
    MatGridListModule,
    MatIconModule,
    MatButtonModule,
    MatListModule,
    MatDividerModule,
  ],
  providers: []
})
export class DestinationModule { }

