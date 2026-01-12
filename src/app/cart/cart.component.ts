import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService, CartItem } from '../cart.service';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-cart',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './cart.component.html',
    styleUrl: './cart.component.css'
})
export class CartComponent implements OnInit {
    cartItems: CartItem[] = [];
    total: number = 0;

    constructor(private cartService: CartService) { }

    ngOnInit(): void {
        this.updateCart();
    }

    updateCart(): void {
        this.cartItems = this.cartService.getItems();
        this.total = this.cartService.getTotal();
    }

    removeItem(productId: number): void {
        this.cartService.removeFromCart(productId);
        this.updateCart();
    }

    incrementItem(productId: number): void {
        this.cartService.incrementQuantity(productId);
        this.updateCart();
    }

    decrementItem(productId: number): void {
        this.cartService.decrementQuantity(productId);
        this.updateCart();
    }

    clearCart(): void {
        this.cartService.clearCart();
        this.updateCart();
    }

    getDiscountedPrice(item: CartItem): number {
        if (item.product.discount) {
            return item.product.price * (1 - item.product.discount / 100);
        }
        return item.product.price;
    }
}
