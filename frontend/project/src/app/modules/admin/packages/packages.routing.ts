import { Route} from '@angular/router';
import { PackagesComponent } from './packages.component';
import { PackageResolver } from './resolver/package.resolver';

export const packageRoutes: Route[] = [
    
{
    path:'',
    component:PackagesComponent
},
{
    path: ':id/details',
    loadChildren: () => import('app/modules/admin/packages/packagedetails/packagesdetails.module').then(m => m.PackageDetailsModule),
    resolve: {
        property: PackageResolver
    }
},


]