import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AuthService } from './auth.service';
import { RouterOutlet } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { HeaderComponent } from './components/header/header.component';
// import { AdminComponent } from './components/admin/admin';


@Component({

selector:'app-root',

standalone:true,


imports:[

  CommonModule,

  LoginComponent,

  HeaderComponent,

  // AdminComponent,

  RouterOutlet

],


templateUrl:'./app.html',


styleUrls:['./app.css']

})


export class App {


constructor(public auth:AuthService){}


}