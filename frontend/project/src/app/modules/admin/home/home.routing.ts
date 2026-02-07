import { Route} from '@angular/router';
import { HomeComponent } from './components/home.component';

export const homeRoutes: Route[] = [
    
{
    path:'',
    component:HomeComponent,
    children: [
      {
          path: '',
          redirectTo: 'homePage',
          pathMatch: 'full'
      },
      {
          path: '**',
          redirectTo: 'homePage'
      }
  ]
}

]