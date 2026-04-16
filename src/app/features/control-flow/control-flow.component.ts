// =============================================================
// ControlFlowComponent - Angular 17+ New Control Flow Syntax
//
// Angular 17 introduced a new built-in control flow syntax:
//  @if / @else if / @else  (replaces *ngIf)
//  @for / @empty           (replaces *ngFor)
//  @switch / @case         (replaces [ngSwitch])
//
// Key benefits over structural directives:
//  - Better TypeScript type narrowing
//  - Required "track" expression in @for (prevents bugs)
//  - @empty block for empty lists
//  - No CommonModule or NgIf/NgFor imports needed
// =============================================================

import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CardComponent } from '../../shared/components/card/card.component';

interface Student {
  id: number;
  name: string;
  grade: 'A' | 'B' | 'C' | 'D' | 'F';
  score: number;
  active: boolean;
}

@Component({
  selector: 'app-control-flow',
  standalone: true,
  imports: [CardComponent],
  templateUrl: './control-flow.component.html',
  styleUrl: './control-flow.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ControlFlowComponent {

  // @if demo
  isLoggedIn = signal(false);
  userRole = signal<'admin' | 'user' | 'guest'>('guest');
  age = signal(20);

  // @for demo
  students = signal<Student[]>([
    { id: 1, name: 'Alice',   grade: 'A', score: 95, active: true  },
    { id: 2, name: 'Bob',     grade: 'B', score: 82, active: true  },
    { id: 3, name: 'Carol',   grade: 'A', score: 91, active: false },
    { id: 4, name: 'David',   grade: 'C', score: 74, active: true  },
    { id: 5, name: 'Eva',     grade: 'F', score: 45, active: true  },
  ]);

  showOnlyActive = signal(false);
  newStudentName = signal('');

  // @switch demo
  selectedDay = signal<number>(1);

  get displayStudents(): Student[] {
    return this.showOnlyActive()
      ? this.students().filter(s => s.active)
      : this.students();
  }

  toggleShowOnlyActive(): void { this.showOnlyActive.update(v => !v); }

  toggleLogin(): void {
    this.isLoggedIn.update(v => !v);
    console.log('[ControlFlow] isLoggedIn:', !this.isLoggedIn());
  }

  cycleRole(): void {
    const roles: Array<'admin' | 'user' | 'guest'> = ['guest', 'user', 'admin'];
    const current = this.userRole();
    const idx = roles.indexOf(current);
    this.userRole.set(roles[(idx + 1) % roles.length]);
  }

  addStudent(): void {
    const name = this.newStudentName().trim();
    if (!name) return;
    const grades: Array<'A' | 'B' | 'C' | 'D' | 'F'> = ['A', 'B', 'C', 'D', 'F'];
    this.students.update(s => [...s, {
      id: s.length + 1,
      name,
      grade: grades[Math.floor(Math.random() * grades.length)],
      score: Math.floor(Math.random() * 60) + 40,
      active: true,
    }]);
    this.newStudentName.set('');
  }

  removeLastStudent(): void {
    this.students.update(s => s.slice(0, -1));
  }

  clearStudents(): void {
    this.students.set([]);
  }

  resetStudents(): void {
    this.students.set([
      { id: 1, name: 'Alice', grade: 'A', score: 95, active: true },
      { id: 2, name: 'Bob',   grade: 'B', score: 82, active: true },
    ]);
  }
}
