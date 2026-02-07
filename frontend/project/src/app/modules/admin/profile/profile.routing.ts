import { Route} from '@angular/router';
import { ProfileComponent } from './profile.component';
import { ProfileResolver } from './profile.resolver';

export const profileRoutes: Route[] = [
    
{
    path:'',
    component:ProfileComponent,
    resolve:{
        profileRoslver:ProfileResolver,
    },
    children: [
      {
          path: '',
          redirectTo: 'profilePage',
          pathMatch: 'full'
      },
      {
          path: '**',
          redirectTo: 'profilePage'
      }
  ]
}

]