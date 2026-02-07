import { Route} from '@angular/router';
import { AddTopDestinationComponent } from './add-top-destination.component';

export const addtopdestinationRoutes: Route[] = [
    
{
    path:'',
    component:AddTopDestinationComponent,
    children: [
      {
          path: '',
          redirectTo: 'AddTopDestinationPage',
          pathMatch: 'full'
      },
      {
          path: '**',
          redirectTo: 'AddTopDestinationPage'
      }
  ]
}

]