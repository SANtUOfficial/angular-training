// =============================================================
// LifecycleComponent - All Angular Lifecycle Hooks Demo
//
// Hooks in order of execution:
//  1. constructor()      - class instantiation (not a lifecycle hook)
//  2. ngOnChanges()      - fires when @Input values change
//  3. ngOnInit()         - fires ONCE after first ngOnChanges
//  4. ngDoCheck()        - fires on every change detection run
//  5. ngAfterContentInit() - after <ng-content> is projected
//  6. ngAfterContentChecked() - after every content check
//  7. ngAfterViewInit()   - after component's view is rendered
//  8. ngAfterViewChecked() - after every view check
//  9. ngOnDestroy()       - before component is removed from DOM
// =============================================================

import {
  Component,
  OnInit,
  OnDestroy,
  OnChanges,
  DoCheck,
  AfterViewInit,
  AfterViewChecked,
  AfterContentInit,
  AfterContentChecked,
  SimpleChanges,
  Input,
  ChangeDetectionStrategy,
  signal,
} from '@angular/core';
import { CardComponent } from '../../shared/components/card/card.component';

// ----- Inner component to demo @Input + ngOnChanges -----
@Component({
  selector: 'app-lifecycle-inner',
  standalone: true,
  template: `
    <div style="background:#fff9db; border:1px solid #fde68a; border-radius:6px; padding:0.75rem">
      <strong>Inner (child) component</strong><br>
      Received &#64;Input value: <code>{{ inputValue }}</code>
    </div>
  `,
})
export class LifecycleInnerComponent implements OnChanges {
  @Input() inputValue: string = '';

  ngOnChanges(changes: SimpleChanges): void {
    console.log('[Inner] ngOnChanges — @Input changed:', changes);
  }
}

// ----- Main lifecycle demo component -----
@Component({
  selector: 'app-lifecycle',
  standalone: true,
  imports: [CardComponent, LifecycleInnerComponent],
  templateUrl: './lifecycle.component.html',
  styleUrl: './lifecycle.component.scss',
  // NOTE: Using Default change detection here so all lifecycle methods fire
  // With OnPush, ngDoCheck and ngAfterViewChecked would only fire when needed
})
export class LifecycleComponent
  implements
    OnInit,
    OnDestroy,
    OnChanges,
    DoCheck,
    AfterViewInit,
    AfterViewChecked,
    AfterContentInit,
    AfterContentChecked
{

  logs = signal<{ hook: string; message: string; time: string }[]>([]);
  inputValue = signal('Hello');
  checkCount = signal(0);
  showInner = signal(true);

  constructor() {
    this.addLog('constructor', 'Class instantiated (not a lifecycle hook)');
    console.log('[LifecycleComponent] constructor called');
  }

  // ===== LIFECYCLE HOOKS IN EXECUTION ORDER =====

  /** 2. Fires BEFORE ngOnInit and whenever @Input bindings change */
  ngOnChanges(changes: SimpleChanges): void {
    this.addLog('ngOnChanges', `@Input changed: ${JSON.stringify(Object.keys(changes))}`);
    console.log('[LifecycleComponent] ngOnChanges:', changes);
  }

  /** 3. Called ONCE after the component initializes */
  ngOnInit(): void {
    this.addLog('ngOnInit', 'Component initialized — safe to use services and @Input');
    console.log('[LifecycleComponent] ngOnInit called');
  }

  /** 4. Called on EVERY change detection cycle (can be expensive!) */
  ngDoCheck(): void {
    this.checkCount.update(n => n + 1);
    // Only log first few to avoid flooding
    if (this.checkCount() <= 5) {
      this.addLog('ngDoCheck', `Change detection run #${this.checkCount()}`);
      console.log('[LifecycleComponent] ngDoCheck run:', this.checkCount());
    }
  }

  /** 5. Called ONCE after ng-content is projected */
  ngAfterContentInit(): void {
    this.addLog('ngAfterContentInit', 'Projected content (ng-content) initialized');
    console.log('[LifecycleComponent] ngAfterContentInit called');
  }

  /** 6. Called after EVERY content check */
  ngAfterContentChecked(): void {
    // Runs often — skip logging after initial to avoid noise
  }

  /** 7. Called ONCE after the component's view and child views render */
  ngAfterViewInit(): void {
    this.addLog('ngAfterViewInit', 'View & child views rendered — safe to access ViewChild');
    console.log('[LifecycleComponent] ngAfterViewInit called');
  }

  /** 8. Called after every view check */
  ngAfterViewChecked(): void {
    // Runs often — skip logging
  }

  /** 9. Called JUST BEFORE component is removed from DOM */
  ngOnDestroy(): void {
    this.addLog('ngOnDestroy', 'Component destroyed — unsubscribe here!');
    console.log('[LifecycleComponent] ngOnDestroy called');
  }

  // ===== INTERACTION HELPERS =====

  triggerChange(): void {
    // Changing the signal triggers change detection and ngDoCheck
    this.inputValue.set(`Value at ${new Date().toLocaleTimeString()}`);
  }

  toggleInner(): void {
    this.showInner.update(v => !v);
  }

  clearLogs(): void {
    this.logs.set([]);
    this.checkCount.set(0);
  }

  private addLog(hook: string, message: string): void {
    const time = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
    // Keep last 20 entries
    this.logs.update(l => [{ hook, message, time }, ...l].slice(0, 20));
  }
}
