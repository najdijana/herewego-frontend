import { Route} from '@angular/router';
import { ActivitiesComponent } from '../activities/activities.component';

export const activitiesRoutes: Route[] = [
    
{
    path:'',
    component:ActivitiesComponent,
    children: [
      {
          path: '',
          redirectTo: 'activitiesPage',
          pathMatch: 'full'
      },
      {
          path: '**',
          redirectTo: 'activitiesPage'
      }
  ]
}

]