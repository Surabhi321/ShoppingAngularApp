import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Product } from '../../product';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';
import { CartItem } from '../../cart';
import { routes } from '../../app.routes';
import { Router } from '@angular/router';


@Component({

selector:'app-cart',

standalone:true,

imports:[CommonModule],

templateUrl:'./cart.html',

styleUrl:'./cart.css'

})


export class CartComponent implements OnInit {


isOpen:boolean = true;


cartItems:CartItem[]=[];



constructor(
private cartService:CartService,
private cdr: ChangeDetectorRef,
private router:Router
){}




ngOnInit(){
  this.loadCart();
}

loadCart() {
  this.cartService.getCart().subscribe(data => {
    const validItems = data.filter(item => item.product !== null);

    // ✅ group by product id and sum quantities
    const grouped = validItems.reduce((acc, item) => {
      const existing = acc.find(i => i.product!.id === item.product!.id);
      if (existing) {
        existing.quantity = (existing.quantity || 1) + (item.quantity || 1);
      } else {
        acc.push({ ...item });
      }
      return acc;
    }, [] as CartItem[]);

    this.cartItems = grouped;
    this.cdr.detectChanges();
  });
}


removeFromCart(index: number) {
    const id = this.cartItems[index].id;
    this.cartService.removeFromCart(id).subscribe(() => {
      this.loadCart(); // ✅ not ngOnInit()
    });
  }

closeCart(){

this.isOpen=false;

}




checkout(){
this.router.navigate(['/checkout'])

}



get totalPrice() {
  return this.cartItems
    .filter(item => item.product !== null)
    .reduce((total, item) => total + (item.product!.price * (item.quantity || 1)), 0);
}





}