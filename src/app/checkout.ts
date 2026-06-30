import { CartComponent } from "./components/cart/cart"

export interface OrderDTO{
    productId:number;
    productName:string;
    quantity:number;
    price:number;
}

export interface Checkout{
    id:number,
    customername:string,
    email:string,
    status:string,
    orderDate:Date,
    items:OrderDTO[]
}