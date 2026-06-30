export interface OrderRequest{
    productId:number;
    quantity:number;
}

export interface OrderResponse{
    productId:number;
    productName:string;
    quantity:number;
    totalprice:number;
}