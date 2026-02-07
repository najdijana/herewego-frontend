import { Route} from '@angular/router';
import { AdminDashboardComponent } from './admin-dashboard.component';

export const admindashboardRoutes: Route[] = [
    
{
    path:'',
    component:AdminDashboardComponent,
    children: [
      {
          path: '',
          redirectTo: 'AdminDashboardPage',
          pathMatch: 'full'
      },
      {
          path: '**',
          redirectTo: 'AdminDashboardPage'
      }
  ]
}

]