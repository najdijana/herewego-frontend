import { Route} from '@angular/router';
import { ServicesComponent } from './services.component';

export const servicesRoutes: Route[] = [
    
{
    path:'',
    component:ServicesComponent,
    children: [
      {
          path: '',
          redirectTo: 'servicesPage',
          pathMatch: 'full'
      },
      {
          path: '**',
          redirectTo: 'servicesPage'
      }
  ]
}

]