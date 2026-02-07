import { Route} from '@angular/router';
import { AboutusComponent } from './aboutus.component';

export const aboutusRoutes: Route[] = [
    
{
    path:'',
    component:AboutusComponent,
    children: [
      {
          path: '',
          redirectTo: 'aboutusPage',
          pathMatch: 'full'
      },
      {
          path: '**',
          redirectTo: 'aboutusPage'
      }
  ]
}

]