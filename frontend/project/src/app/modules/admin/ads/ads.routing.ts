import { Route} from '@angular/router';
import { AdsComponent } from '../ads/ads.component';
import { UserDataResolver } from 'app/app.resolver';

export const adsRoutes: Route[] = [
    
{
    path:'',
    component:AdsComponent,
    children: [
      {
          path: '',
          redirectTo: 'AdsPage',
          pathMatch: 'full'
      },
      {
          path: '**',
          redirectTo: 'AdsPage'
      }
  ]
}

]