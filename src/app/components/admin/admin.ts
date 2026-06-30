import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/products/product.service';

@Component({
  selector: 'app-admin',
  imports: [
    FormsModule, 
    CommonModule
  ],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class AdminComponent {
  activeTab:string='products';
  constructor(private productservice:ProductService){}


showAddForm:boolean=false;



newProduct:any={

name:'',
price:'',
image:''

};



products:any[]=[];


ngOnInit(){

this.productservice.getProducts()
.subscribe(data=>{

this.products = data;

});

}



orders:any[]=[];



addProduct(){


const product={

id:Date.now(),

name:this.newProduct.name,

price:Number(this.newProduct.price),

image:this.newProduct.image

};


this.productservice.addProduct(product);



this.newProduct={

name:'',
price:'',
image:''

};


this.showAddForm=false;


}




deleteProduct(id:number){


this.productservice.deleteProduct(id);


}
}
