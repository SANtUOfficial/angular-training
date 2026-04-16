// =============================================================
// AppComponent - Root Component (Shell)
//
// Key concepts:
//  - The root component acts as the application shell
//  - RouterOutlet renders the currently active route's component
//  - Standalone component: imports are declared here (no NgModule)
//  - ChangeDetectionStrategy.OnPush: re-renders only when inputs change
//    or signals/observables emit
// =============================================================

import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

interface NavItem {
  path: string;
  label: string;
  icon: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  // All dependencies are imported directly here — no NgModule!
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  title = 'Angular 19 Training App';

  // Signal to track sidebar collapsed state
  sidebarOpen = signal(true);

  // Navigation items for the sidebar
  navItems: NavItem[] = [
    { path: '/dashboard',    label: 'Dashboard',          icon: '🏠' },
    { path: '/architecture', label: 'Architecture & DI',  icon: '🏗️' },
    { path: '/cli-demo',     label: 'Angular CLI',        icon: '⌨️' },
    { path: '/components',   label: 'Components',         icon: '🧩' },
    { path: '/lifecycle',    label: 'Lifecycle Hooks',    icon: '🔄' },
    { path: '/templates',    label: 'Templates & Styling',icon: '🎨' },
    { path: '/databinding',  label: 'Data Binding',       icon: '🔗' },
    { path: '/control-flow', label: 'Control Flow',       icon: '🔀' },
    { path: '/pipes',        label: 'Pipes',              icon: '🪄' },
    { path: '/directives',   label: 'Directives',         icon: '📌' },
    { path: '/standalone',   label: 'Standalone',         icon: '🔋' },
  ];

  toggleSidebar(): void {
    this.sidebarOpen.update(v => !v);
  }
}

