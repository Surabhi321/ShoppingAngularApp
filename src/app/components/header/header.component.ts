import { Component, EventEmitter, Output } from '@angular/core';
import { AuthService } from '../../auth.service';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';
import { Router } from '@angular/router';
import { OnInit } from '@angular/core';
import { Observable } from 'rxjs';

@Component({

  selector: 'app-header',

  standalone: true,
  imports: [CommonModule],

  template: `

  <header>

<h1>
MyStreet
</h1>


<button

*ngIf="auth.role === 'guest'"

(click)="openCart()">


🛒 Cart

<span class="cart-badge">{{ cartCount$ | async }}</span>


</button>



<button
(click)="auth.logout()">

Logout

</button>


</header>


  `,

  styleUrls: ['./header.component.css']

})


export class HeaderComponent implements OnInit {
    cartCount$!: Observable<number>;
constructor(
public auth:AuthService,
private cartService:CartService,
private router:Router
){}

// cartCount$ = this.cartService.cartCount$;


ngOnInit() {
    this.cartCount$ = this.cartService.cartCount$; // ✅ assigned after constructor
    this.cartService.updateCartCount();
  }

  openCart() {
    this.router.navigate(['/cart']);
  }


}