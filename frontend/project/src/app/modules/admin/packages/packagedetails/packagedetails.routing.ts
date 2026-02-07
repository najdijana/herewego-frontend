import { Route} from '@angular/router';
import { PackagedetailsComponent } from './packagedetails.component';

export const packagedetailsRoutes: Route[] = [
    
{
    path:'',
    component:PackagedetailsComponent,
    children: [
      {
          path: '',
          redirectTo: 'packagedetailsPage',
          pathMatch: 'full'
      },
      {
          path: '**',
          redirectTo: 'packagedetailsPage'
      }
  ]
}

]