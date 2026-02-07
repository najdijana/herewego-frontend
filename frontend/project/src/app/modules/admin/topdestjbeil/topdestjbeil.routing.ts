import { Route} from '@angular/router';
import { TopdestjbeilComponent } from './topdestjbeil.component';

export const topdestjbeilRoutes: Route[] = [
    
{
    path:'',
    component:TopdestjbeilComponent,
    children: [
      {
          path: '',
          redirectTo: 'topdestjbeilPage',
          pathMatch: 'full'
      },
      {
          path: '**',
          redirectTo: 'topdestjbeilPage'
      }
  ]
}

]