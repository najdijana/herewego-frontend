import { Route} from '@angular/router';
import { Error404Component } from './error404.component';

export const error404Routes: Route[] = [
    
{
    path:'',
    component:Error404Component,
    children: [
      {
          path: '',
          redirectTo: 'error404Page',
          pathMatch: 'full'
      },
      {
          path: '**',
          redirectTo: 'error404Page'
      }
  ]
}

]