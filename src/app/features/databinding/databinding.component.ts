// =============================================================
// DatabindingComponent - All 4 Types of Data Binding
//
// 1. Interpolation:     {{ expression }}       — one-way (TS → DOM)
// 2. Property Binding:  [property]="value"     — one-way (TS → DOM)
// 3. Event Binding:     (event)="handler()"    — one-way (DOM → TS)
// 4. Two-way Binding:   [(ngModel)]="property" — both directions
// =============================================================

import { Component, ChangeDetectionStrategy, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms'; // required for ngModel
import { CardComponent } from '../../shared/components/card/card.component';

@Component({
  selector: 'app-databinding',
  standalone: true,
  imports: [FormsModule, CardComponent], // FormsModule provides ngModel
  templateUrl: './databinding.component.html',
  styleUrl: './databinding.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DatabindingComponent {

  // --- Interpolation demo ---
  appName = 'Angular Training App';
  version = 19;
  today = new Date();
  expression = computed(() => 2 + 2);

  // --- Property binding demo ---
  isButtonDisabled = signal(false);
  imageSrc = signal('https://angular.dev/assets/images/ng-logo.svg');
  imageAlt = signal('Angular Logo');
  progressValue = signal(60);

  // --- Event binding demo ---
  clickCount = signal(0);
  lastKey = signal('');
  mousePosition = signal({ x: 0, y: 0 });
  eventLog = signal<string[]>([]);

  // --- Two-way binding demo (ngModel) ---
  userName = signal('');         // used with two-way binding
  twoWayText = '';               // plain property for traditional [(ngModel)]
  selectedColor = '';
  rangeValue = 50;

  // Computed from twoWayText (shows reactivity)
  get reversedText(): string {
    return this.twoWayText.split('').reverse().join('');
  }

  // --- Interaction handlers ---
  onButtonClick(): void {
    this.clickCount.update(n => n + 1);
    this.addLog(`Button clicked! Count: ${this.clickCount()}`);
    console.log('[DatabindingComponent] Button clicked, count:', this.clickCount());
  }

  onKeyUp(event: KeyboardEvent): void {
    this.lastKey.set(event.key);
    this.addLog(`Key pressed: ${event.key}`);
  }

  onMouseMove(event: MouseEvent): void {
    this.mousePosition.set({ x: event.offsetX, y: event.offsetY });
  }

  toggleButton(): void {
    this.isButtonDisabled.update(v => !v);
  }

  clearLog(): void {
    this.eventLog.set([]);
    this.clickCount.set(0);
    this.lastKey.set('');
  }

  private addLog(msg: string): void {
    this.eventLog.update(l => [msg, ...l].slice(0, 8));
  }
}
