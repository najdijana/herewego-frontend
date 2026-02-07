import { Route} from '@angular/router';
import { TopdestnorthComponent } from './topdestnorth.component';

export const topdestnorthRoutes: Route[] = [
    
{
    path:'',
    component:TopdestnorthComponent,
    children: [
      {
          path: '',
          redirectTo: 'topdestnorthPage',
          pathMatch: 'full'
      },
      {
          path: '**',
          redirectTo: 'topdestnorthPage'
      }
  ]
}

]