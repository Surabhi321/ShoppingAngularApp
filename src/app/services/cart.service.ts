import { Injectable } from '@angular/core';
import  { CartItem } from '../cart';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private apiUrl = 'http://localhost:8080/api/cart';

  private cartCountSubject =
new BehaviorSubject<number>(0);



cartCount$ =
this.cartCountSubject.asObservable();
  constructor(private http:HttpClient){}

  cartItems:CartItem[]=[];


getCart(){

return this.http.get<CartItem[]>(
this.apiUrl
);

}

addToCart(cart:any){

return this.http.post<CartItem>(

this.apiUrl,

cart

);


}



removeFromCart(id:number){

return this.http.delete(

`${this.apiUrl}/${id}`

);

}



// TOTAL

getTotal(){

return this.getCart();

}



updateCartCount(){


this.getCart()
.subscribe(data=>{


this.cartCountSubject.next(
data.length
);


});
}

}
