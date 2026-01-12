import { Injectable } from '@angular/core';
import { Product } from './product';
import { HttpClient } from '@angular/common/http';
import { Observable, map, forkJoin } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(private http: HttpClient) { }

  retrieveProducts(): Observable<Product[]> {
    return this.http.get<{ bikes: any[] }>('/api/bikes.json').pipe(
      map(response => response.bikes.map((item, index) => this.mapToProduct(item, index, 'bikes')))
    );
  }

  retrieveAccessories(): Observable<Product[]> {
    return this.http.get<any[]>('/api/accessories.json').pipe(
      map(items => items.map((item, index) => this.mapToProduct(item, index, 'accessories')))
    );
  }

  retrieveAllProducts(): Observable<Product[]> {
    return forkJoin([this.retrieveProducts(), this.retrieveAccessories()]).pipe(
      map(([bikes, accessories]) => [...bikes, ...accessories])
    );
  }

  retrieveProduct(id: number, type: 'bikes' | 'accessories' = 'bikes'): Observable<Product> {
    if (type === 'bikes') {
      return this.retrieveProducts().pipe(
        map(products => products.find(p => p.id === id) || this.getEmptyProduct())
      );
    } else {
      return this.retrieveAccessories().pipe(
        map(products => products.find(p => p.id === id) || this.getEmptyProduct())
      );
    }
  }

  private mapToProduct(item: any, index: number, type: string): Product {
    // Generate ID based on index + type offset to avoid collision
    // Bikes: 1-99, Accessories: 101-199
    const id = type === 'bikes' ? index + 1 : index + 101;

    return {
      id: id,
      name: item.name,
      category: item.category || (type === 'bikes' ? 'Vélo' : 'Accessoire'),
      description: item.description,
      price: item.price,
      imageUrl: item.imageUrl,
      discount: item.discount
    };
  }

  private getEmptyProduct(): Product {
    return { id: 0, name: 'Not Found', category: '', description: '', price: 0 };
  }
}

