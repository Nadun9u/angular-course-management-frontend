 import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import {MatSlideToggle} from '@angular/material/slide-toggle';
import {MatSidenavModule} from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';


import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Header } from './component/header/header';
import { Content } from './component/content/content/content';
import { Car } from './component/car/car';
import { Home } from './component/home/home';
import { Admin } from './component/admin/admin';
import { User } from './component/user/user';
import { Forbidden } from './component/forbidden/forbidden';
import { Login } from './component/login/login';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { UserAuth } from './service/user-auth';
import { RouterModule, Routes } from '@angular/router';
import { AuthInterceptor } from './component/auth/auth.interceptor';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { authGuard } from './component/auth/auth-guard';
import { Signup } from './component/signup/signup';
import { ToastrModule } from 'ngx-toastr';
// import { BrowserAnimationsModule } from '@angular/platform-browser/animations'


@NgModule({
  declarations: [
    App,
    Header,
    Content,
    Car,
    Home,
    Admin,
    User,
    Forbidden,
    Login,
    Signup,



  ],
  imports: [
    BrowserModule,

    AppRoutingModule,
     MatToolbarModule,
           MatButtonModule,
           MatIconModule,
           MatCardModule,
           MatSlideToggle,
           MatToolbarModule,
           MatSidenavModule,
           MatListModule,
           FormsModule,
           HttpClientModule,
           RouterModule,
           ToastrModule.forRoot({
                 positionClass: 'toast-bottom-center',
                 timeOut: 3000,
                 toastClass: 'toast-success',
                 closeButton: true
               })

  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(withEventReplay()),

    authGuard,
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
      }
  ],
  bootstrap: [App]
})
export class AppModule { }
