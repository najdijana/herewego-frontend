import {NgModule, Optional, SkipSelf} from '@angular/core';
import {MATERIAL_SANITY_CHECKS} from '@angular/material/core';
import {MAT_FORM_FIELD_DEFAULT_OPTIONS} from '@angular/material/form-field';
import {FuseConfirmationModule} from '@fuse/services/confirmation-old';
import {FuseLoadingModule} from '@fuse/services/loading-old';
import {FuseMediaWatcherModule} from '@fuse/services/media-watcher-old/media-watcher.module';
import {FusePlatformModule} from '@fuse/services/platform-old/platform.module';
import {FuseSplashScreenModule} from '@fuse/services/splash-screen-old/splash-screen.module';
import {FuseUtilsModule} from '@fuse/services/utils-old/utils.module';

@NgModule({
  imports: [
    FuseConfirmationModule,
    FuseLoadingModule,
    FuseMediaWatcherModule,
    FusePlatformModule,
    FuseSplashScreenModule,
    FuseUtilsModule
  ],
  providers: [
    {
      // Disable 'theme' sanity check
      provide: MATERIAL_SANITY_CHECKS,
      useValue: {
        doctype: true,
        theme: false,
        version: true
      }
    },
    {
      // Use the 'fill' appearance on Angular Material form fields by default
      provide: MAT_FORM_FIELD_DEFAULT_OPTIONS,
      useValue: {
        appearance: 'fill'
      }
    }
  ]
})
export class FuseModule {
  /**
   * Constructor
   */
  constructor(@Optional() @SkipSelf() parentModule?: FuseModule) {
    if (parentModule) {
      throw new Error('FuseModule has already been loaded. Import this module in the AppModule only!');
    }
  }
}
