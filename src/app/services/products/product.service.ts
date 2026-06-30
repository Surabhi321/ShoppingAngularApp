import { Injectable } from '@angular/core';
import { Product } from '../../product';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  constructor(private http:HttpClient){}
  private apiUrl =
'http://localhost:8080/api/products';

  products:Product[]=[


{
 id:1,
 name:'Shoes',
 price:2000,
 image:'https://assets.adidas.com/images/w_1880,f_auto,q_auto/6c2f7028e26d40ed98a512420cb4db00_9366/IG8292_HM3_hover.jpg'
},


{
 id:2,
 name:'Watch',
 price:1500,
 image:'https://cdn.fcglcdn.com/brainbees/images/products/583x720/22015013a.webp'
},


{
 id:3,
 name:'Bag',
 price:1000,
 image:'https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_600,h_600/global/092837/01/fnd/IND/fmt/png/Phase-Reliable-Lightweight-Backpack'
}
  ];

  getProducts(){

return this.http.get<Product[]>(this.apiUrl);

}



addProduct(product:Product){

return this.http.post<Product>(
this.apiUrl+ '/addProduct',
product
);

}



deleteProduct(id:number){
return this.http.delete(
`${this.apiUrl}/${id}`
);

}
}
