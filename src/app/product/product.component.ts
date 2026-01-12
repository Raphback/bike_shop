import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../product.service';
import { Product } from '../product';
import { CartService } from '../cart.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent implements OnInit {

  product: Product = { id: 0, name: "", category: "", description: "", price: 0 };

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService
  ) { }

  ngOnInit() {
    let id: number = Number(this.route.snapshot.paramMap.get('id'));
    const url = this.route.snapshot.url;
    // Check if the path starts with 'accessories' or if the preceding path segment was 'accessories'
    // Actually ActivatedRoute here matches 'bikes/:id' or 'accessories/:id'
    // Because this component is used in a route, we can check the path configuration or current URL

    // Simple check on the first segment of the full URL
    const isAccessory = window.location.pathname.includes('accessories');
    const type = isAccessory ? 'accessories' : 'bikes';

    this.productService.retrieveProduct(id, type).subscribe((product: Product) => {
      this.product = product;
    });
  }

  addToCart(): void {
    this.cartService.addToCart(this.product);
  }

  getDiscountedPrice(): number {
    if (this.product.discount) {
      return this.product.price * (1 - this.product.discount / 100);
    }
    return this.product.price;
  }
}
