import { Component, OnInit } from '@angular/core';
import { Product } from '../product';

import { ProductService } from '../product.service';
import { CartService } from '../cart.service';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-products-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './products-list.component.html',
  styleUrl: './products-list.component.css'
})
export class ProductsListComponent implements OnInit {

  allProducts: Product[] = [];
  products: Product[] = []; // Displayed products
  title: string = 'Unified Catalog';

  // Filters
  filterType: 'all' | 'bikes' | 'accessories' = 'all';
  filterName: string = '';
  filterMaxPrice: number = 3000;
  filterMinPrice: number = 0;

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    // Determine initial filter based on route
    const path = this.route.snapshot.url[0]?.path;
    if (path === 'accessories') this.filterType = 'accessories';
    else if (path === 'bikes') this.filterType = 'bikes';

    // Update title based on initial filter
    this.updateTitle();

    this.productService.retrieveAllProducts().subscribe((products: Product[]) => {
      this.allProducts = products;
      this.applyFilters();
    });
  }

  applyFilters(): void {
    // Prevent crossing
    if (this.filterMinPrice > this.filterMaxPrice) {
      const temp = this.filterMinPrice;
      this.filterMinPrice = this.filterMaxPrice;
      this.filterMaxPrice = temp;
    }

    this.products = this.allProducts.filter(p => {
      // Type Check
      let typeMatch = true;
      if (this.filterType === 'bikes') typeMatch = p.id <= 100;
      if (this.filterType === 'accessories') typeMatch = p.id > 100;

      // Price Check
      const priceMatch = p.price >= this.filterMinPrice && p.price <= this.filterMaxPrice;

      // Name Check
      const nameMatch = p.name.toLowerCase().includes(this.filterName.toLowerCase());

      return typeMatch && priceMatch && nameMatch;
    });
    this.updateTitle();
  }

  updateTitle() {
    if (this.filterType === 'bikes') this.title = 'Bike Catalog';
    else if (this.filterType === 'accessories') this.title = 'Accessories Catalog';
    else this.title = 'Full Catalog';
  }

  getDetailLink(product: Product): any[] {
    const prefix = product.id > 100 ? '/accessories' : '/bikes';
    return [prefix, product.id];
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product);
  }
}
