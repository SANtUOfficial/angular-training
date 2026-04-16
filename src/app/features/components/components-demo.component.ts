// =============================================================
// ComponentsDemoComponent - Parent-Child Communication
//
// Key concepts:
//  - Parent passes data to child via @Input property binding
//  - Child sends events to parent via @Output EventEmitter
//  - Demonstrates reusable components
// =============================================================

import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { ChildComponent, ProductItem } from './child/child.component';
import { CardComponent } from '../../shared/components/card/card.component';

@Component({
  selector: 'app-components-demo',
  standalone: true,
  imports: [ChildComponent, CardComponent],
  templateUrl: './components-demo.component.html',
  styleUrl: './components-demo.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ComponentsDemoComponent {

  // Parent state using signals
  selectedProduct = signal<ProductItem>({ id: 1, name: 'Angular Book', price: 49 });
  parentMessage = signal('Hello from Parent!');
  eventLog = signal<string[]>([]);
  cart = signal<ProductItem[]>([]);
  wishlist = signal<string[]>([]);

  products: ProductItem[] = [
    { id: 1, name: 'Angular Book', price: 49 },
    { id: 2, name: 'TypeScript Course', price: 99 },
    { id: 3, name: 'RxJS Guide', price: 39 },
  ];

  selectProduct(product: ProductItem): void {
    this.selectedProduct.set(product);
    this.addLog(`Parent: Switched product to "${product.name}"`);
    console.log('[ParentComponent] Selected product:', product);
  }

  // This method is called when child emits (productBought) event
  onProductBought(product: ProductItem): void {
    this.cart.update(c => [...c, product]);
    this.addLog(`🛒 Added to cart: "${product.name}" — $${product.price}`);
    console.log('[ParentComponent] Received productBought event:', product);
  }

  // This method is called when child emits (addedToWishlist) event
  onAddedToWishlist(productName: string): void {
    this.wishlist.update(w => [...w, productName]);
    this.addLog(`❤️ Added to wishlist: "${productName}"`);
    console.log('[ParentComponent] Received addedToWishlist event:', productName);
  }

  clearLog(): void {
    this.eventLog.set([]);
    this.cart.set([]);
    this.wishlist.set([]);
  }

  private addLog(message: string): void {
    this.eventLog.update(logs => [message, ...logs.slice(0, 9)]);
  }
}
