import {NgModule} from '@angular/core';
import {FuseScrollResetDirective} from '@fuse/directives/scroll-reset-old/scroll-reset.directive';

@NgModule({
  declarations: [
    FuseScrollResetDirective
  ],
  exports: [
    FuseScrollResetDirective
  ]
})
export class FuseScrollResetModule {
}
