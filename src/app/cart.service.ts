import { Injectable } from '@angular/core';
import { Product } from './product';

export interface CartItem {
    product: Product;
    quantity: number;
}

@Injectable({
    providedIn: 'root'
})
export class CartService {
    private items: CartItem[] = [];

    constructor() { }

    addToCart(product: Product): void {
        const existingItem = this.items.find(item => item.product.id === product.id);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            this.items.push({ product, quantity: 1 });
        }
    }

    removeFromCart(productId: number): void {
        this.items = this.items.filter(item => item.product.id !== productId);
    }

    incrementQuantity(productId: number): void {
        const item = this.items.find(item => item.product.id === productId);
        if (item) {
            item.quantity++;
        }
    }

    decrementQuantity(productId: number): void {
        const item = this.items.find(item => item.product.id === productId);
        if (item) {
            if (item.quantity > 1) {
                item.quantity--;
            } else {
                // Si la quantité est 1, on supprime l'article
                this.removeFromCart(productId);
            }
        }
    }

    getItems(): CartItem[] {
        return this.items;
    }

    clearCart(): void {
        this.items = [];
    }

    getTotal(): number {
        return this.items.reduce((total, item) => {
            const price = item.product.discount
                ? item.product.price * (1 - item.product.discount / 100)
                : item.product.price;
            return total + (price * item.quantity);
        }, 0);
    }

    getItemCount(): number {
        return this.items.reduce((count, item) => count + item.quantity, 0);
    }
}
