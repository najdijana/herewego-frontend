import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { homeRoutes } from './home.routing';
import { RouterModule } from '@angular/router';
import { HomeComponent } from './components/home.component';
import {MatIconModule} from '@angular/material/icon';
import { FuseAlertModule } from '@fuse/components/alert-old';
import { FuseCardModule } from '@fuse/components/card-old';
import { MatButtonModule } from '@angular/material/button';
import { AboutushomeComponent } from './components/aboutushome/aboutushome.component';
import { ServiceshomeComponent } from './components/serviceshome/serviceshome.component';
import { PackageshomeComponent } from './components/packageshome/packageshome.component';
import { GuideshomeComponent } from './components/guideshome/guideshome.component';
import { StepshomeComponent } from './components/stepshome/stepshome.component';
import { BookhomeComponent } from './components/bookhome/bookhome.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatNativeDateModule, MatOptionModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { PackageService } from '../packages/service/package.service';
import { TopdesthomeComponent } from './components/topdesthome/topdesthome.component';
import { GuiderService } from '../guider/services/guider-profile.service';

@NgModule({
  declarations: [
    HomeComponent,
    AboutushomeComponent,
     ServiceshomeComponent,
    PackageshomeComponent,
    GuideshomeComponent,
    StepshomeComponent,
    BookhomeComponent,
    TopdesthomeComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(homeRoutes),
    FuseAlertModule,
    MatIconModule,
    FuseCardModule,
    MatButtonModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatOptionModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  providers: [PackageService,GuiderService]
})
export class HomeModule { }
