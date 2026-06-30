import {Component} from '@angular/core';
import {AuthService} from '../../auth.service';


@Component({

selector:'app-login',

standalone:true,

template:`

<div class="login">

<h1>🛍️ MyStreet</h1>

<button (click)="auth.login('admin')">
🔐 Admin
</button>


<button (click)="auth.login('guest')">
🛒 Guest
</button>


</div>

`,

styleUrls:['./login.component.css']

})


export class LoginComponent{

constructor(public auth:AuthService){}

}