import {NgModule} from '@angular/core';
import {FuseScrollbarDirective} from '@fuse/directives/scrollbar-old/scrollbar.directive';

@NgModule({
  declarations: [
    FuseScrollbarDirective
  ],
  exports: [
    FuseScrollbarDirective
  ]
})
export class FuseScrollbarModule {
}
