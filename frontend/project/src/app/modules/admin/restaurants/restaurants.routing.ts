import { Route} from '@angular/router';

import { RestaurantsComponent } from './restaurants.component';

export const restaurantsRoutes: Route[] = [
    
{
    path:'',
    component:RestaurantsComponent,
    children: [
      {
          path: '',
          redirectTo: 'restaurantsPage',
          pathMatch: 'full'
      },
      {
          path: '**',
          redirectTo: 'restaurantsPage'
      }
  ]
}

]