import {CommonModule} from '@angular/common';
import {NgModule} from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatDividerModule} from '@angular/material/divider';
import {MatIconModule} from '@angular/material/icon';
import {MatMenuModule} from '@angular/material/menu';
import {MatTooltipModule} from '@angular/material/tooltip';
import {RouterModule} from '@angular/router';
import {
    FuseHorizontalNavigationBasicItemComponent
} from '@fuse/components/navigation-old/horizontal/components/basic/basic.component';
import {
    FuseHorizontalNavigationBranchItemComponent
} from '@fuse/components/navigation-old/horizontal/components/branch/branch.component';
import {
    FuseHorizontalNavigationDividerItemComponent
} from '@fuse/components/navigation-old/horizontal/components/divider/divider.component';
import {
    FuseHorizontalNavigationSpacerItemComponent
} from '@fuse/components/navigation-old/horizontal/components/spacer/spacer.component';
import {FuseHorizontalNavigationComponent} from '@fuse/components/navigation-old/horizontal/horizontal.component';
import {
    FuseVerticalNavigationAsideItemComponent
} from '@fuse/components/navigation-old/vertical/components/aside/aside.component';
import {
    FuseVerticalNavigationBasicItemComponent
} from '@fuse/components/navigation-old/vertical/components/basic/basic.component';
import {
    FuseVerticalNavigationCollapsableItemComponent
} from '@fuse/components/navigation-old/vertical/components/collapsable/collapsable.component';
import {
    FuseVerticalNavigationDividerItemComponent
} from '@fuse/components/navigation-old/vertical/components/divider/divider.component';
import {
    FuseVerticalNavigationGroupItemComponent
} from '@fuse/components/navigation-old/vertical/components/group/group.component';
import {
    FuseVerticalNavigationSpacerItemComponent
} from '@fuse/components/navigation-old/vertical/components/spacer/spacer.component';
import {FuseVerticalNavigationComponent} from '@fuse/components/navigation-old/vertical/vertical.component';
import {FuseScrollbarModule} from '@fuse/directives/scrollbar-old/public-api';
import {TranslocoModule} from "@ngneat/transloco";

@NgModule({
  declarations: [
    FuseHorizontalNavigationBasicItemComponent,
    FuseHorizontalNavigationBranchItemComponent,
    FuseHorizontalNavigationDividerItemComponent,
    FuseHorizontalNavigationSpacerItemComponent,
    FuseHorizontalNavigationComponent,
    FuseVerticalNavigationAsideItemComponent,
    FuseVerticalNavigationBasicItemComponent,
    FuseVerticalNavigationCollapsableItemComponent,
    FuseVerticalNavigationDividerItemComponent,
    FuseVerticalNavigationGroupItemComponent,
    FuseVerticalNavigationSpacerItemComponent,
    FuseVerticalNavigationComponent
  ],
    imports: [
        CommonModule,
        RouterModule,
        MatButtonModule,
        MatDividerModule,
        MatIconModule,
        MatMenuModule,
        MatTooltipModule,
        FuseScrollbarModule,
        TranslocoModule
    ],
  exports: [
    FuseHorizontalNavigationComponent,
    FuseVerticalNavigationComponent
  ]
})
export class FuseNavigationModule {
}
