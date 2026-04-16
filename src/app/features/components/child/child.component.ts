// =============================================================
// ChildComponent - Demonstrates @Input and @Output
//
// Key concepts:
//  - @Input() receives data FROM parent
//  - @Output() + EventEmitter sends events TO parent
//  - In Angular 19, prefer input() and output() signals over decorators
//    (both approaches are shown here)
// =============================================================

import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnChanges,
  SimpleChanges,
  ChangeDetectionStrategy,
} from '@angular/core';

export interface ProductItem {
  id: number;
  name: string;
  price: number;
}

@Component({
  selector: 'app-child',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="child-card">
      <div class="child-header">
        <span>🧩 Child Component</span>
        <span class="badge bg-success">Received &#64;Input</span>
      </div>

      <!-- &#64;Input data rendered in child template -->
      <p><strong>Product Name:</strong> {{ product.name }}</p>
      <p><strong>Price:</strong> &#36;{{ product.price }}</p>
      <p><strong>Message from parent:</strong> "{{ message }}"</p>

      <div class="child-actions">
        <!-- Clicking sends event BACK to parent via &#64;Output -->
        <button class="btn btn-primary" (click)="onBuyClick()">Buy Now</button>
        <button class="btn btn-secondary" (click)="onWishlistClick()">Add to Wishlist</button>
      </div>
    </div>
  `,
  styles: [`
    .child-card {
      border: 2px dashed #22c55e;
      border-radius: 8px;
      padding: 1rem;
      background: #f0fdf4;
    }
    .child-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.75rem;
      font-weight: 600;
      color: #166534;
    }
    .child-actions {
      display: flex;
      gap: 0.5rem;
      margin-top: 0.75rem;
    }
  `],
})
export class ChildComponent implements OnChanges {

  // @Input — data flows DOWN from parent to child
  @Input({ required: true }) product!: ProductItem;
  @Input() message: string = '';

  // @Output — events flow UP from child to parent
  // EventEmitter<T> is a typed event stream
  @Output() productBought = new EventEmitter<ProductItem>();
  @Output() addedToWishlist = new EventEmitter<string>(); // emits product name

  // OnChanges fires when @Input values change
  ngOnChanges(changes: SimpleChanges): void {
    console.log('[ChildComponent] @Input changed:', changes);
    if (changes['product']) {
      console.log('[ChildComponent] Product updated to:', this.product.name);
    }
  }

  onBuyClick(): void {
    console.log('[ChildComponent] Emitting productBought event:', this.product);
    // emit() sends the event to the parent's (productBought) handler
    this.productBought.emit(this.product);
  }

  onWishlistClick(): void {
    console.log('[ChildComponent] Emitting addedToWishlist event');
    this.addedToWishlist.emit(this.product.name);
  }
}
