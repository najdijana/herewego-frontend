import { Route} from '@angular/router';
import { TopdestakkarComponent } from './topdestakkar.component';

export const topdestakkarRoutes: Route[] = [
    
{
    path:'',
    component:TopdestakkarComponent,
    children: [
      {
          path: '',
          redirectTo: 'topdestakkarPage',
          pathMatch: 'full'
      },
      {
          path: '**',
          redirectTo: 'topdestakkarPage'
      }
  ]
}

]