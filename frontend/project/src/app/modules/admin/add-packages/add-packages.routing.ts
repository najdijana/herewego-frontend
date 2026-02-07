import { Route} from '@angular/router';
import { AddPackagesComponent } from './add-packages.component';

export const addpackagesRoutes: Route[] = [
    
{
    path:'',
    component:AddPackagesComponent,
    children: [
      {
          path: '',
          redirectTo: 'AddPackagesPage',
          pathMatch: 'full'
      },
      {
          path: '**',
          redirectTo: 'AddPackagesPage'
      }
  ]
}

]