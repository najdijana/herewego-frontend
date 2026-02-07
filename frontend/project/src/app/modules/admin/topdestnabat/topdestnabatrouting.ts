import { Route} from '@angular/router';
import { TopdestnabatComponent } from './topdestnabat.component';

export const topdestnabatRoutes: Route[] = [
    
{
    path:'',
    component:TopdestnabatComponent,
    children: [
      {
          path: '',
          redirectTo: 'topdestnabatPage',
          pathMatch: 'full'
      },
      {
          path: '**',
          redirectTo: 'topdestnabatPage'
      }
  ]
}

]