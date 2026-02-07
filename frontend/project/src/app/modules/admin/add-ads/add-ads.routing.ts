

import { Route} from '@angular/router';
import { AddAdsComponent } from '../add-ads/add-ads.component';

export const addadsRoutes: Route[] = [
    
{
    path:'',
    component:AddAdsComponent,
    children: [
      {
          path: '',
          redirectTo: 'AddAdsPage',
          pathMatch: 'full'
      },
      {
          path: '**',
          redirectTo: 'AddAdsPage'
      }
  ]
}

]