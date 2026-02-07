import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import {COMMA, ENTER} from '@angular/cdk/keycodes';

import {appRoutes } from './app.routing';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ExtraOptions, PreloadAllModules, RouterModule } from '@angular/router';
import { AngularFireModule } from '@angular/fire/compat';
import { LayoutModule } from './layout/layout.module';
import {FuseModule} from '@fuse';
import {FuseMockApiModule} from '@fuse/lib/mock-api';
import {FuseConfigModule} from '@fuse/services/config-old';
import { environment } from 'environment/environment';
import {provideFuse} from "@fuse/fuse.provider";
import { appConfig } from './core/config/app.config';
import { mockApiServices } from './mock-api';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { MAT_RADIO_DEFAULT_OPTIONS } from '@angular/material/radio';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { IconsModule } from './core/icons/icons.module';
import {getStorage, provideStorage} from '@angular/fire/storage';
import {AngularFireStorageModule} from '@angular/fire/compat/storage';
import {getApp, initializeApp, provideFirebaseApp} from '@angular/fire/app';
import { AngularFirestoreModule } from '@angular/fire/compat/firestore';
import { DestinationsComponent } from './modules/admin/destinations/destinations.component';


const routerConfig: ExtraOptions = {
  preloadingStrategy: PreloadAllModules,
  scrollPositionRestoration: 'enabled',
  anchorScrolling: 'enabled',
  initialNavigation: 'enabledBlocking'
};
@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    RouterModule.forRoot(appRoutes, routerConfig),
    BrowserAnimationsModule,
    AngularFireModule.initializeApp(environment.firebase),
    AngularFirestoreModule.enablePersistence(),
    MatSnackBarModule,
    IconsModule,
    LayoutModule,
    AngularFireStorageModule,
    provideStorage(() => getStorage()),
    provideFirebaseApp(() => initializeApp(environment.firebase)),
    FuseModule,
    FuseConfigModule.forRoot(appConfig),
    FuseMockApiModule.forRoot(mockApiServices),
  ],
  providers: [
    provideFuse({
      fuse: {
          layout: 'classy',
          scheme: 'light',
          screens: {
              sm: '600px',
              md: '960px',
              lg: '1280px',
              xl: '1440px',
          },
          theme: 'theme-default',
          themes: [
              {
                  id: 'theme-default',
                  name: 'Default',
              },
              {
                  id: 'theme-brand',
                  name: 'Brand',
              },
              {
                  id: 'theme-teal',
                  name: 'Teal',
              },
              {
                  id: 'theme-rose',
                  name: 'Rose',
              },
              {
                  id: 'theme-purple',
                  name: 'Purple',
              },
              {
                  id: 'theme-amber',
                  name: 'Amber',
              },
          ],

      },
  }),

  {
    provide: MAT_RADIO_DEFAULT_OPTIONS,
    useValue: { color: 'primary' } 
  },

  //{provide: MatPaginatorIntl, useClass: MyCustomPaginatorIntl},
  // {
  //     provide: MAT_CHIPS_DEFAULT_OPTIONS,
  //     useValue: {
  //         separatorKeyCodes: [ENTER, COMMA]
  //     }
  // },
  ],
  exports: [RouterModule],
  bootstrap: [AppComponent]
})
export class AppModule { }
