import { Routes } from '@angular/router';
import { ProductsListComponent } from './products-list/products-list.component';
import { ProductComponent } from './product/product.component';
import { CartComponent } from './cart/cart.component';
import { ContactComponent } from './contact/contact.component';

export const routes: Routes = [
    { path: '', redirectTo: 'catalog', pathMatch: 'full' },
    { path: 'catalog', component: ProductsListComponent },
    { path: 'bikes', redirectTo: 'catalog', pathMatch: 'full' }, // Redirect legacy
    { path: 'accessories', redirectTo: 'catalog', pathMatch: 'full' }, // Redirect legacy
    { path: 'bikes/:id', component: ProductComponent },
    { path: 'accessories/:id', component: ProductComponent },
    { path: 'cart', component: CartComponent },
    { path: 'contact', component: ContactComponent }
];