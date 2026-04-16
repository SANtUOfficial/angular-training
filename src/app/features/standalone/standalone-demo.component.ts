// =============================================================
// StandaloneDemoComponent - Standalone Components Deep Dive
//
// Key concepts:
//  - standalone: true — no NgModule needed
//  - imports in @Component() — direct imports instead of modules
//  - bootstrapApplication() replaces platformBrowserDynamic()
//  - provideRouter() replaces RouterModule.forRoot()
//  - This is the default in Angular 17+
// =============================================================

import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { CardComponent } from '../../shared/components/card/card.component';
import { TruncatePipe } from '../../shared/pipes/truncate.pipe';
import { HighlightDirective } from '../../shared/directives/highlight.directive';

// ----- A standalone sub-component (imported directly, no module) -----
@Component({
  selector: 'app-standalone-badge',
  standalone: true, // <-- this makes it standalone
  template: `
    <span class="standalone-badge">
      🔋 Standalone Component: <strong>{{ label }}</strong>
      <small>Created: {{ createdAt | date:'shortTime' }}</small>
    </span>
  `,
  styles: [`
    .standalone-badge {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      background: #f0fdf4;
      border: 1px solid #86efac;
      border-radius: 6px;
      padding: 8px 12px;
      font-size: 0.85rem;
      small { color: #64748b; }
    }
  `],
  imports: [DatePipe], // DatePipe is imported directly (standalone)
})
export class StandaloneBadgeComponent {
  label = 'StandaloneBadge';
  createdAt = new Date();
}

// ----- Main Standalone Demo -----
@Component({
  selector: 'app-standalone-demo',
  standalone: true, // <-- no NgModule
  // All imports are declared HERE, not in a module
  imports: [
    CardComponent,          // shared component
    StandaloneBadgeComponent, // a standalone sub-component
    TruncatePipe,           // custom standalone pipe
    HighlightDirective,     // custom standalone directive
    RouterLink,             // from @angular/router
    DatePipe,
    UpperCasePipe,
  ],
  templateUrl: './standalone-demo.component.html',
  styleUrl: './standalone-demo.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StandaloneDemoComponent {

  today = new Date();
  description = 'Angular Standalone Components were introduced in Angular 14 and became the default in Angular 17. They eliminate the need for NgModules by allowing components to import their own dependencies directly.';

  features = [
    { title: 'No NgModule Required',     detail: 'Components declare their own imports in @Component()',           icon: '🚫' },
    { title: 'Direct Imports',           detail: 'Import pipes, directives, and components where you use them',     icon: '📦' },
    { title: 'Lazy Loading',             detail: 'loadComponent() works with standalone components natively',       icon: '⚡' },
    { title: 'Tree Shakeable',           detail: 'Unused code is removed by the bundler more effectively',          icon: '🌲' },
    { title: 'Simpler Testing',          detail: 'Test components in isolation without module setup',               icon: '🧪' },
    { title: 'Default in Angular 17+',   detail: 'New ng generate commands create standalone components by default', icon: '✅' },
  ];

  comparisonRows = [
    {
      aspect: 'Declaration',
      moduleWay: 'Declare in @NgModule declarations array',
      standaloneWay: 'standalone: true in @Component',
    },
    {
      aspect: 'Importing dependencies',
      moduleWay: 'Import shared modules (e.g., CommonModule)',
      standaloneWay: 'Import exactly what you need (DatePipe, NgClass...)',
    },
    {
      aspect: 'Bootstrapping',
      moduleWay: 'platformBrowserDynamic().bootstrapModule(AppModule)',
      standaloneWay: 'bootstrapApplication(AppComponent, appConfig)',
    },
    {
      aspect: 'Routing',
      moduleWay: 'RouterModule.forRoot(routes)',
      standaloneWay: 'provideRouter(routes) in appConfig.providers',
    },
    {
      aspect: 'HTTP Client',
      moduleWay: 'HttpClientModule in imports',
      standaloneWay: 'provideHttpClient() in appConfig.providers',
    },
    {
      aspect: 'Lazy loading',
      moduleWay: 'loadChildren: () => import(./module)',
      standaloneWay: 'loadComponent: () => import(./component)',
    },
  ];
}
