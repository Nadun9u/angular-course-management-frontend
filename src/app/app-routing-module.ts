import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Car } from './component/car/car';
import {Home} from './component/home/home';
import {User} from './component/user/user';
import {Admin} from './component/admin/admin';
import {Login} from './component/login/login';
import {Forbidden} from './component/forbidden/forbidden';
import {authGuard} from './component/auth/auth-guard';
import {Signup} from './component/signup/signup';




const routes: Routes = [


 { path: '', component:Signup },
 { path: 'home', component:Home },
 { path: 'signup', component:Signup },
  {path:'cars',component:Car},
  {path:'user',component:User ,canActivate:[authGuard], data:{roles:['user']}},
  {path:'admin',component:Admin , canActivate:[authGuard], data:{roles:['admin']}},
  {path:'login',component:Login },
  {path:'forbidden',component:Forbidden}
  ];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
