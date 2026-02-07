import { Route} from '@angular/router';
import { UserDataResolver } from 'app/app.resolver';
import { ContactUsComponent } from './contact-us.component';

export const contactusRoutes: Route[] = [
    
{
    path:'',
    component:ContactUsComponent,
    children: [
      {
          path: '',
          redirectTo: 'ContactUsPage',
          pathMatch: 'full'
      },
      {
          path: '**',
          redirectTo: 'ContactUsPage'
      }
  ]
}

]