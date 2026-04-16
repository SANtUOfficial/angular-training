// =============================================================
// DirectivesDemoComponent - Built-in & Custom Directives
//
// Directives types:
//  1. Structural directives: change DOM structure (@if, @for, NgTemplateOutlet)
//  2. Attribute directives: modify element appearance/behavior (ngClass, ngStyle)
//  3. Custom directive: HighlightDirective (in shared/directives/)
// =============================================================

import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { NgClass, NgStyle } from '@angular/common';
import { CardComponent } from '../../shared/components/card/card.component';
import { HighlightDirective } from '../../shared/directives/highlight.directive';

interface Task {
  id: number;
  title: string;
  priority: 'high' | 'medium' | 'low';
  done: boolean;
}

@Component({
  selector: 'app-directives-demo',
  standalone: true,
  imports: [NgClass, NgStyle, CardComponent, HighlightDirective],
  templateUrl: './directives-demo.component.html',
  styleUrl: './directives-demo.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DirectivesDemoComponent {

  // ngClass demo
  tasks = signal<Task[]>([
    { id: 1, title: 'Learn Angular Standalone',  priority: 'high',   done: false },
    { id: 2, title: 'Build Training App',         priority: 'high',   done: false },
    { id: 3, title: 'Study Signals',              priority: 'medium', done: true  },
    { id: 4, title: 'Review TypeScript',          priority: 'low',    done: true  },
    { id: 5, title: 'Practice RxJS',              priority: 'medium', done: false },
  ]);

  toggleTask(id: number): void {
    this.tasks.update(tasks =>
      tasks.map(t => t.id === id ? { ...t, done: !t.done } : t)
    );
    console.log('[DirectivesDemo] Task toggled:', id);
  }

  // ngStyle demo
  boxWidth = signal(150);
  boxHeight = signal(80);
  boxBorderRadius = signal(8);
  boxColor = signal('#3b82f6');
  boxText = signal('ngStyle Box');

  // Highlight directive demo (custom)
  highlightColor = signal('#fbbf24');
  items = signal(['Angular', 'TypeScript', 'RxJS', 'Signals', 'Standalone Components']);
}
