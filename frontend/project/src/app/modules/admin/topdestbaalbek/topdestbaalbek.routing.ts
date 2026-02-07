import { Route} from '@angular/router';
import { TopdestbaalbekComponent } from './topdestbaalbek.component';

export const topdestbaalbekRoutes: Route[] = [
    
{
    path:'',
    component:TopdestbaalbekComponent,
    children: [
      {
          path: '',
          redirectTo: 'topdestbaalbekPage',
          pathMatch: 'full'
      },
      {
          path: '**',
          redirectTo: 'topdestbaalbekPage'
      }
  ]
}

]