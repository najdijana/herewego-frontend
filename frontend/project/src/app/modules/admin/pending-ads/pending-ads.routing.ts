import { Route} from '@angular/router';
import { PendingAdsComponent } from './pending-ads.component';

export const pendingadsRoutes: Route[] = [
    
    {
        path:'',
        component:PendingAdsComponent,
        children: [
          {
              path: '',
              redirectTo: 'PendingAdsPage',
              pathMatch: 'full'
          },
          {
              path: '**',
              redirectTo: 'PendingAdsPage'
          }
      ]
    }
    
    ]