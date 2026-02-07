import { Route} from '@angular/router';
import { TopdestbekaaComponent } from './topdestbekaa.component';

export const topdestbekaaRoutes: Route[] = [
    
{
    path:'',
    component:TopdestbekaaComponent,
    children: [
      {
          path: '',
          redirectTo: 'topdestbekaaPage',
          pathMatch: 'full'
      },
      {
          path: '**',
          redirectTo: 'topdestbekaaPage'
      }
  ]
}

]