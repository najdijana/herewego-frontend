import { Route} from '@angular/router';
import { AccommodationsComponent } from './accommodations.component';

export const accommodationsRoutes: Route[] = [
    
{
    path:'',
    component:AccommodationsComponent,
    children: [
      {
          path: '',
          redirectTo: 'accommodationsPage',
          pathMatch: 'full'
      },
      {
          path: '**',
          redirectTo: 'accommodationsPage'
      }
  ]
}

]