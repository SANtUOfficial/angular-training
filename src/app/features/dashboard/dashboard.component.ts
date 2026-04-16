// =============================================================
// DashboardComponent - Homepage listing all topics
// =============================================================

import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

interface TopicCard {
  title: string;
  path: string;
  icon: string;
  description: string;
  badge: string;
  color: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent {

  topics: TopicCard[] = [
    {
      title: 'Angular Architecture',
      path: '/architecture',
      icon: '🏗️',
      description: 'Component + Service + Dependency Injection. Learn how Angular apps are structured with a layered architecture and the DI system.',
      badge: 'Core',
      color: '#3b82f6',
    },
    {
      title: 'Angular CLI',
      path: '/cli-demo',
      icon: '⌨️',
      description: 'Essential CLI commands: ng new, ng generate, ng build, ng serve, ng test. Your daily development toolkit.',
      badge: 'Tool',
      color: '#8b5cf6',
    },
    {
      title: 'Components',
      path: '/components',
      icon: '🧩',
      description: '@Input and @Output decorators for parent-child communication. Building reusable and composable component trees.',
      badge: 'Core',
      color: '#22c55e',
    },
    {
      title: 'Lifecycle Hooks',
      path: '/lifecycle',
      icon: '🔄',
      description: 'ngOnInit, ngOnChanges, ngOnDestroy, ngAfterViewInit and more. Understand when and how Angular calls these methods.',
      badge: 'Core',
      color: '#f59e0b',
    },
    {
      title: 'Templates & Styling',
      path: '/templates',
      icon: '🎨',
      description: 'Inline vs external templates, style binding, class binding, template reference variables, and ViewEncapsulation.',
      badge: 'UI',
      color: '#ec4899',
    },
    {
      title: 'Data Binding',
      path: '/databinding',
      icon: '🔗',
      description: 'All 4 types: Interpolation {{ }}, Property [prop], Event (click), and Two-way [(ngModel)] binding explained interactively.',
      badge: 'Core',
      color: '#0891b2',
    },
    {
      title: 'Control Flow',
      path: '/control-flow',
      icon: '🔀',
      description: 'Angular 17+ built-in syntax: @if, @for with @empty, @switch. Replaces *ngIf, *ngFor and [ngSwitch] directives.',
      badge: 'Angular 17+',
      color: '#d97706',
    },
    {
      title: 'Pipes',
      path: '/pipes',
      icon: '🪄',
      description: 'Built-in pipes: date, uppercase, currency, number, percent, json, slice. Plus creating a custom TruncatePipe.',
      badge: 'Transform',
      color: '#7c3aed',
    },
    {
      title: 'Directives',
      path: '/directives',
      icon: '📌',
      description: 'ngClass and ngStyle for dynamic styling. Building a custom HighlightDirective with @HostListener and Renderer2.',
      badge: 'DOM',
      color: '#059669',
    },
    {
      title: 'Standalone Components',
      path: '/standalone',
      icon: '🔋',
      description: 'The Angular 17+ default. No NgModules, direct imports, standalone pipes/directives, and bootstrapApplication().',
      badge: 'Modern',
      color: '#0f766e',
    },
  ];

  techStack = [
    { name: 'Angular',     version: '19' },
    { name: 'TypeScript',  version: '5.x' },
    { name: 'RxJS',        version: '7.x' },
    { name: 'SCSS',        version: 'CSS3' },
    { name: 'Node.js',     version: '22' },
    { name: 'Angular CLI', version: '19' },
  ];
}
