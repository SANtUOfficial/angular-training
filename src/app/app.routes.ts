// =============================================================
// App Routes - Central routing configuration
//
// Key concepts:
//  - provideRouter() is used in app.config.ts (not app.module.ts)
//  - Lazy loading: loadComponent() only loads code when route is visited
//  - This improves initial bundle size and load time
// =============================================================

import { Routes } from '@angular/router';

export const routes: Routes = [
  // Default redirect to dashboard
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full',
  },

  // Dashboard - eagerly loaded (it's the home page, loaded on startup)
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent),
    title: 'Dashboard | Angular Training',
  },

  // A. Angular Architecture - Service + DI demo
  {
    path: 'architecture',
    loadComponent: () =>
      import('./features/architecture/architecture.component').then(m => m.ArchitectureComponent),
    title: 'Architecture | Angular Training',
  },

  // B. Angular CLI Demo
  {
    path: 'cli-demo',
    loadComponent: () =>
      import('./features/cli-demo/cli-demo.component').then(m => m.CliDemoComponent),
    title: 'CLI Demo | Angular Training',
  },

  // C. Components - @Input, @Output, parent-child
  {
    path: 'components',
    loadComponent: () =>
      import('./features/components/components-demo.component').then(m => m.ComponentsDemoComponent),
    title: 'Components | Angular Training',
  },

  // D. Lifecycle Hooks
  {
    path: 'lifecycle',
    loadComponent: () =>
      import('./features/lifecycle/lifecycle.component').then(m => m.LifecycleComponent),
    title: 'Lifecycle Hooks | Angular Training',
  },

  // E. Templates & Styling
  {
    path: 'templates',
    loadComponent: () =>
      import('./features/templates/templates.component').then(m => m.TemplatesComponent),
    title: 'Templates | Angular Training',
  },

  // F. Data Binding
  {
    path: 'databinding',
    loadComponent: () =>
      import('./features/databinding/databinding.component').then(m => m.DatabindingComponent),
    title: 'Data Binding | Angular Training',
  },

  // G. Control Flow (Angular 17+ @if, @for, @switch)
  {
    path: 'control-flow',
    loadComponent: () =>
      import('./features/control-flow/control-flow.component').then(m => m.ControlFlowComponent),
    title: 'Control Flow | Angular Training',
  },

  // H. Pipes - built-in and custom
  {
    path: 'pipes',
    loadComponent: () =>
      import('./features/pipes/pipes-demo.component').then(m => m.PipesDemoComponent),
    title: 'Pipes | Angular Training',
  },

  // I. Directives - ngClass, ngStyle, custom highlight directive
  {
    path: 'directives',
    loadComponent: () =>
      import('./features/directives/directives-demo.component').then(m => m.DirectivesDemoComponent),
    title: 'Directives | Angular Training',
  },

  // J. Standalone Components
  {
    path: 'standalone',
    loadComponent: () =>
      import('./features/standalone/standalone-demo.component').then(m => m.StandaloneDemoComponent),
    title: 'Standalone | Angular Training',
  },

  // Wildcard - redirect unknown paths to dashboard
  {
    path: '**',
    redirectTo: 'dashboard',
  },
];
