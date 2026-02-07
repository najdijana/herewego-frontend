import { Route} from '@angular/router';
import { TopdestmlComponent } from './topdestml.component';

export const topdestmlRoutes: Route[] = [
    
{
    path:'',
    component:TopdestmlComponent,
    children: [
      {
          path: '',
          redirectTo: 'topdestmlPage',
          pathMatch: 'full'
      },
      {
          path: '**',
          redirectTo: 'topdestmlPage'
      }
  ]
}

]