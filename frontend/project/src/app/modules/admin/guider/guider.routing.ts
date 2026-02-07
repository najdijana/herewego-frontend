import { Route } from '@angular/router';
import { GuiderComponent } from './guider.component';
import { GuiderProfileResolver } from './resolver/guider-profile.resolver';

export const guiderRoutes: Route[] = [

  {
    path: '',
    component: GuiderComponent
  },
  {
    path: ':id/details',
    loadChildren: () => import('./guider-profile/guider-profile.module').then(m => m.GuiderProfileModule),
    resolve: {
      guider: GuiderProfileResolver
    }
  },
]
