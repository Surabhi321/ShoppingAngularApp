import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';
import { OrderService } from '../../services/order/order';
import { CartItem } from '../../cart';

@Component({
  selector: 'app-checkout',
  imports: [FormsModule, CommonModule],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class Checkout {

  isOpen = true;
  isConfirmed = false;
  isLoading = false;       // ✅ loading state
  errorMessage = '';       // ✅ error message

  cartItems: CartItem[] = [];
  totalAmount = 0;

  formData = {
    fullName: '',
    email: '',
    street: '',
    postalCode: '',
    city: ''
  };

  constructor(
    private cartService: CartService,     // ✅ cart items lene ke liye
    private orderService: OrderService    // ✅ order place karne ke liye
  ) {}

  ngOnInit() {
    // ✅ cart items load karo
    this.cartService.getCart().subscribe(data => {
      this.cartItems = data.filter(item => item.product !== null);

      // ✅ total calculate karo
      this.totalAmount = this.cartItems.reduce((total, item) =>
        total + (item.product!.price * (item.quantity || 1)), 0
      );
    });
  }

  submit() {
    // ✅ validation
    if (!this.formData.fullName || !this.formData.email) {
      this.errorMessage = 'Please fill all required fields';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    // ✅ har cart item ke liye order place karo
    const orderRequests = this.cartItems.map(item => ({
      productId: item.product!.id,
      quantity: item.quantity || 1
    }));

    // ✅ ek ek karke orders place karo
    let completedOrders = 0;

    orderRequests.forEach(orderReq => {
      this.orderService.placeOrder(orderReq).subscribe({
        next: (res:any) => {
          console.log('Order placed:', res);
          completedOrders++;

          // ✅ jab sab orders complete ho jaaye
          if (completedOrders === orderRequests.length) {
            this.isConfirmed = true;
            this.isLoading = false;
            this.cartService.updateCartCount(); // ✅ cart count reset
          }
        },
        error: (err:any) => {
          console.error('Order failed:', err);
          this.errorMessage = 'Order failed. Please try again.';
          this.isLoading = false;
        }
      });
    });
  }

  close() {
    this.isOpen = false;
  }

}
