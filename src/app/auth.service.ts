import { Injectable } from '@angular/core';
import { Router } from '@angular/router';


@Injectable({
 providedIn:'root'
})

export class AuthService{


role:string|null=null;

constructor(private router:Router){}
login(role:string){

this.role=role;


if(role === 'admin'){

this.router.navigate(['/admin']);

}


else if(role === 'guest'){

this.router.navigate(['/']);

}


}


logout(){

this.role=null;

this.router.navigate(['/']);

}


}