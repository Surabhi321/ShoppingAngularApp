import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { CartComponent } from './components/cart/cart';
import { AdminComponent } from './components/admin/admin';
import { Checkout } from './components/checkout/checkout';


export const routes: Routes = [

 {
   path:'',
   component: HomeComponent
 },
 {
 path:'cart',
 component:CartComponent
},
{
  path:'admin',
  component:AdminComponent
},
{
  path:'checkout',
  component:Checkout
}

];