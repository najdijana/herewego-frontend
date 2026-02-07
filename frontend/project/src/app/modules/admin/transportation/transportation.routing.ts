import { Route} from '@angular/router';
import { TransportationComponent } from '../transportation/transportation.component';

export const transportationRoutes: Route[] = [
    
{
    path:'',
    component:TransportationComponent,
    children: [
      {
          path: '',
          redirectTo: 'transportationPage',
          pathMatch: 'full'
      },
      {
          path: '**',
          redirectTo: 'transportationPage'
      }
  ]
}

]