// =============================================================
// CardComponent - Shared Reusable UI Component
//
// This demonstrates creating a reusable component that:
//  - Accepts content via @Input
//  - Uses content projection (<ng-content>)
//  - Is standalone (importable directly)
// =============================================================

import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush, // OnPush = only update when inputs change
  template: `
    <div class="card">
      @if (title) {
        <div class="card-header">
          <h3>{{ title }}</h3>
          @if (badge) {
            <span class="badge">{{ badge }}</span>
          }
        </div>
      }
      <div class="card-body">
        <!-- ng-content projects any child content into this slot -->
        <ng-content />
      </div>
    </div>
  `,
  styles: [`
    .card {
      border: 1px solid #dee2e6;
      border-radius: 8px;
      overflow: hidden;
      margin-bottom: 1rem;
      background: #fff;
      box-shadow: 0 2px 4px rgba(0,0,0,0.06);
    }
    .card-header {
      background: #f8f9fa;
      padding: 0.75rem 1rem;
      border-bottom: 1px solid #dee2e6;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .card-header h3 {
      margin: 0;
      font-size: 1rem;
      font-weight: 600;
      color: #333;
    }
    .badge {
      background: #3b82f6;
      color: white;
      padding: 2px 8px;
      border-radius: 12px;
      font-size: 0.75rem;
    }
    .card-body {
      padding: 1rem;
    }
  `],
})
export class CardComponent {
  @Input() title: string = '';
  @Input() badge: string = '';
}
