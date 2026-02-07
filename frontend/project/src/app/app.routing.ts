import { ActivatedRouteSnapshot, CanActivate, Route, Router, RouterStateSnapshot, UrlTree} from '@angular/router';
import { LayoutComponent } from './layout/layout.component';
import { UserDataResolver } from './app.resolver';
import { AuthService } from './shared/services/auth.service';
import { Observable } from 'rxjs';
import { AuthGuard } from './permissions.guard';
import { RoleGuard } from './RoleGuard.guard';
import { RoleTypeOptions } from './shared/models/user.interface';
import { ProfileGuard } from './profile.guards';
// Define the AuthGuard class

export const appRoutes: Route[] = [

    { path: '', pathMatch: 'full', redirectTo: 'home' },
    {
        path:'',
        component:LayoutComponent,
        resolve:{
            userDataResolver:UserDataResolver
        },
        children:[
            {
                path:'home',
                loadChildren: () => import('./modules/admin/home/home.module').then(m => m.HomeModule),
            },
            {
                path: 'user-profile/:id',
                loadChildren: () => import('./modules/admin/profile/profile.module').then(m => m.ProfileModule),
                canActivate: [AuthGuard, ProfileGuard]
            },
            {
                path:'guider',
                loadChildren:()=> import('./modules/admin/guider/guider.module').then(m => m.GuiderModule),
            },
            {
                path:'auth',
                loadChildren:()=> import('./modules/auth/auth-dialog/auth-dialog.module').then(m => m.AuthDialogModule),
            },
            {
                path:'packages',
                loadChildren:()=> import('./modules/admin/packages/packages.module').then(m => m.PackagesModule),
            },
            {
                path:'aboutus',
                loadChildren:()=> import('./modules/admin/aboutus/aboutus.module').then(m => m.AboutusModule),
            },
            {
                path:'404',
                loadChildren:()=> import('./modules/admin/error404/error404.module').then(m => m.Error404Module),
            },
            {
                path:'services',
                loadChildren:()=> import('./modules/admin/services/services.module').then(m => m.ServicesModule),
            } , 
            {
                path:'activities',
                loadChildren:()=> import('./modules/admin/activities/activities.module').then(m => m.ActivitiesModule),
            },
            {
                path:'restaurants',
                loadChildren:()=> import('./modules/admin/restaurants/restaurants.module').then(m => m.RestaurantssModule),
            } ,
            {
                path:'transportation',
                loadChildren:()=> import('./modules/admin/transportation/transportation.module').then(m => m.TransportationModule),
            },
            {
                path:'accommodations',
                loadChildren:()=> import('./modules/admin/accommodations/accommodations.module').then(m => m.AccommodationsModule),
            },    
            {
                path:'topdest-bei',
                loadChildren:()=> import('./modules/admin/topdestbei/topdestbei.module').then(m => m.TopdestbeiModule),
            },
            {
                path:'topdest-south',
                loadChildren:()=> import('./modules/admin/topdestsouth/topdestsouth.module').then(m => m.TopdestsouthModule),
            },   
            {
                path:'topdest-jbeil',
                loadChildren:()=> import('./modules/admin/topdestjbeil/topdestjbeil.module').then(m => m.TopdestjbeilModule),
            },   
            {
                path:'topdest-ml',
                loadChildren:()=> import('./modules/admin/topdestml/topdestml.module').then(m => m.TopdestmlModule),
            }, 
            {
                path:'topdest-north',
                loadChildren:()=> import('./modules/admin/topdestnorth/topdestnorth.module').then(m => m.TopdestnorthModule),
            }, 
            {
                path:'topdest-akkar',
                loadChildren:()=> import('./modules/admin/topdestakkar/topdestakkar.module').then(m => m.TopdestakkarModule),
            },  
            {
                path:'topdest-nabat',
                loadChildren:()=> import('./modules/admin/topdestnabat/topdestnabat.module').then(m => m.TopdestnabatModule),
            },        
            {
                path:'topdest-bekaa',
                loadChildren:()=> import('./modules/admin/topdestbekaa/topdestbekaa.module').then(m => m.TopdestbekaaModule),
            },      
            {
                path:'topdest-baalbek',
                loadChildren:()=> import('./modules/admin/topdestbaalbek/topdestbaalbek.module').then(m => m.TopdestbaalbekModule),
            }, 
            {
                path:'ads',
                loadChildren:()=> import('./modules/admin/ads/ads.module').then(m => m.AdsModule),
                canActivate: [AuthGuard]
            },
            //only admin
            {
                path: 'admin-dashboard',
                loadChildren: () => import('./modules/admin/admin-dashboard/admin-dashboard.module').then(m => m.AdminDashboardModule),
                canActivate: [AuthGuard, RoleGuard],
                data: { roles: [RoleTypeOptions.ADMIN] }
              },
            //only admin and guider
            {
                path: 'add-ads',
                loadChildren: () => import('./modules/admin/add-ads/add-ads.module').then(m => m.AddAdsdModule),
                canActivate: [AuthGuard, RoleGuard],
                data: { roles: [RoleTypeOptions.ADMIN, RoleTypeOptions.GUIDER] }
              },
              {
                path: 'add-packages',
                loadChildren: () => import('./modules/admin/add-packages/add-packages.module').then(m => m.AddPackageModule),
                canActivate: [AuthGuard, RoleGuard],
                data: { roles: [RoleTypeOptions.ADMIN, RoleTypeOptions.GUIDER] }
              },
              {
                path: 'add-top-destination',
                loadChildren: () => import('./modules/admin/add-top-destination/add-top-destination.module').then(m => m.AddTopDestinationModule),
                canActivate: [AuthGuard, RoleGuard],
                data: { roles: [RoleTypeOptions.ADMIN, RoleTypeOptions.GUIDER] }
              },
              {
                path: 'pending-ads',
                loadChildren: () => import('./modules/admin/pending-ads/pending-ads.module').then(m => m.PendingAdsModule),
                canActivate: [AuthGuard, RoleGuard],
                data: { roles: [RoleTypeOptions.ADMIN, RoleTypeOptions.GUIDER] }
              },
            {
                path:'destinations',
                loadChildren:()=> import('./modules/admin/destinations/destinations.module').then(m => m.DestinationModule),
            },
            {
                path:'contact-us',
                loadChildren:()=> import('./modules/admin/contact-us/contact-us.module').then(m => m.ContactUsModule),
            },            
        ]                         
    },
    {
        path:'verify-email',
        loadChildren: () => import('./modules/auth/verify-email/verify-email.module').then(m => m.AuthVerifyEmailModule),
    },
]

