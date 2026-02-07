import { Route } from '@angular/router';
import { VerifyEmailComponent } from './verify-email.component';

export const authVerifyEmailRoutes: Route[] = [
  {
    path: '',
    component: VerifyEmailComponent
  }
];
