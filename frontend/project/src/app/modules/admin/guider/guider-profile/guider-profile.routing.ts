import { Route} from '@angular/router';
import { GuiderProfileComponent } from './guider-profile.component';

export const guiderRoutes: Route[] = [
    
{
    path:'',
    component:GuiderProfileComponent,
    children: [
      {
          path: '',
          redirectTo: 'guiderProfile',
          pathMatch: 'full'
      },
      {
          path: '**',
          redirectTo: 'guiderProfile'
      }
  ]
}

]