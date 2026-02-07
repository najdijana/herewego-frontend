import { Route} from '@angular/router';
import { TopdestbeiComponent } from './topdestbei.component';

export const topdestbeiRoutes: Route[] = [
    
{
    path:'',
    component:TopdestbeiComponent,
    children: [
      {
          path: '',
          redirectTo: 'topdestbeiPage',
          pathMatch: 'full'
      },
      {
          path: '**',
          redirectTo: 'topdestbeiPage'
      }
  ]
}

]