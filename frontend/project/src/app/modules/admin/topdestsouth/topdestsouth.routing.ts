import { Route} from '@angular/router';
import { TopdestsouthComponent } from './topdestsouth.component';

export const topdestsouthRoutes: Route[] = [
    
{
    path:'',
    component:TopdestsouthComponent,
    children: [
      {
          path: '',
          redirectTo: 'topdestsouthPage',
          pathMatch: 'full'
      },
      {
          path: '**',
          redirectTo: 'topdestsouthPage'
      }
  ]
}

]