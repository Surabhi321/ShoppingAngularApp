import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../product';
import { CartService } from '../../services/cart.service';
import { ProductService } from '../../services/products/product.service';

@Component({

selector:'app-home',

standalone:true,

imports:[CommonModule],

template:`

<h2 class="home-title">
Trending on MyStreet
</h2>


<h3>
Products Count: {{products.length}}
</h3>


<div class="grid">


<div 
*ngFor="let p of products"
class="product-card">


<h2>
{{p.name}}
</h2>


<p>
₹{{p.price}}
</p>


<img 
[src]="p.image"
width="200">

<button (click)="add(p)">
Add to cart
</button>
</div>



</div>

`,

styleUrls:['./home.component.css']

})


export class HomeComponent implements OnInit{

    products: Product[] = [];
constructor(private cartservice:CartService,private productservice:ProductService, private cd:ChangeDetectorRef){}

    ngOnInit(){


this.productservice
.getProducts()
.subscribe({

next:(data)=>{

console.log("API Products:",data);

this.products=data;
this.cd.detectChanges();

},


error:(err)=>{

console.log("Product API Error:",err);

}

});




}






cart: Product[] = [];



add(product: Product){


const cartData = {

  product:{
    id: product.id
  },

  quantity:1

};


console.log("cart data",cartData);



this.cartservice
.addToCart(cartData)
.subscribe(data=>{


console.log(
"Added to cart",
data
);


this.cartservice.updateCartCount();


});


}

}