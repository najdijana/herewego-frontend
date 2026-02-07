import { NgModule } from '@angular/core';
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';

@NgModule()
export class IconsModule {
  /**
   * Constructor
   */
  constructor(
    private _domSanitizer: DomSanitizer,
    private _matIconRegistry: MatIconRegistry
  ) {
    // Register icon sets
    this._matIconRegistry.addSvgIconSet(this._domSanitizer.bypassSecurityTrustResourceUrl('assets/icons/material-twotone.svg'));
    this._matIconRegistry.addSvgIconSetInNamespace('mat_outline', this._domSanitizer.bypassSecurityTrustResourceUrl('assets/icons/material-outline.svg'));
    this._matIconRegistry.addSvgIconSetInNamespace('mat_solid', this._domSanitizer.bypassSecurityTrustResourceUrl('assets/icons/material-solid.svg'));
    this._matIconRegistry.addSvgIconSetInNamespace('feather', this._domSanitizer.bypassSecurityTrustResourceUrl('assets/icons/feather.svg'));
    this._matIconRegistry.addSvgIconSetInNamespace('heroicons_outline', this._domSanitizer.bypassSecurityTrustResourceUrl('assets/icons/heroicons-outline.svg'));
    this._matIconRegistry.addSvgIconSetInNamespace('heroicons_solid', this._domSanitizer.bypassSecurityTrustResourceUrl('assets/icons/heroicons-solid.svg'));

    this._matIconRegistry
      .addSvgIcon('apple', this._domSanitizer.bypassSecurityTrustResourceUrl('assets/icons/social-providers/apple.svg'))
      .addSvgIcon('google-colored', this._domSanitizer.bypassSecurityTrustResourceUrl('assets/icons/social-providers/ext/google.svg'))
      .addSvgIcon('facebook', this._domSanitizer.bypassSecurityTrustResourceUrl('assets/icons/social-providers/ext/facebook.svg'))
      .addSvgIcon('twitter', this._domSanitizer.bypassSecurityTrustResourceUrl('assets/icons/social-providers/twitter.svg'));
    // .addSvgIcon('github', this._domSanitizer.bypassSecurityTrustResourceUrl('assets/icons/social-providers/github-circle.svg'))
    // .addSvgIcon('microsoft', this._domSanitizer.bypassSecurityTrustResourceUrl('assets/icons/social-providers/microsoft.svg'))
    // .addSvgIcon('yahoo', this._domSanitizer.bypassSecurityTrustResourceUrl('assets/icons/social-providers/yahoo.svg'));
  }
}
