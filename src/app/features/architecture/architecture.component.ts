// =============================================================
// ArchitectureComponent - Demonstrates Angular Architecture
//
// Concepts covered:
//  1. Component is the VIEW layer
//  2. Service holds BUSINESS LOGIC
//  3. Dependency Injection (DI) - Angular provides services automatically
//  4. Signals for reactive state
//  5. OnPush change detection
// =============================================================

import { Component, OnInit, inject, ChangeDetectionStrategy, signal } from '@angular/core';
import { DatePipe, NgClass } from '@angular/common';
import { UserService } from '../../core/services/user.service';
import { User } from '../../core/models/user.model';
import { CardComponent } from '../../shared/components/card/card.component';

@Component({
  selector: 'app-architecture',
  standalone: true,

  // ---- Import dependencies directly (Standalone style — no NgModule) ----
  imports: [DatePipe, NgClass, CardComponent],

  templateUrl: './architecture.component.html',
  styleUrl: './architecture.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush, // Efficient rendering
})
export class ArchitectureComponent implements OnInit {

  // =====================================================
  // DEPENDENCY INJECTION (DI)
  // Modern Angular uses inject() function instead of constructor injection.
  // Angular's DI system looks up the UserService from the root injector
  // and provides the same singleton instance everywhere it's requested.
  // =====================================================
  private userService = inject(UserService);

  // Expose service signals to the template
  readonly users = this.userService.users;
  readonly userCount = this.userService.userCount;
  readonly adminUsers = this.userService.adminUsers;

  // Local component state using signals
  selectedUser = signal<User | null>(null);
  newUserName = signal('');
  showAddForm = signal(false);

  ngOnInit(): void {
    console.log('[ArchitectureComponent] ngOnInit — component initialized');
    console.log('[ArchitectureComponent] Users loaded from service:', this.users());
  }

  selectUser(user: User): void {
    this.selectedUser.set(user);
    console.log('[ArchitectureComponent] Selected user:', user.name);
  }

  toggleAddForm(): void {
    this.showAddForm.update(v => !v);
  }

  addUser(): void {
    const name = this.newUserName().trim();
    if (!name) return;

    // Delegate to service — component should NOT contain business logic
    this.userService.addUser({
      name,
      email: `${name.toLowerCase().replace(/\s/g, '.')}@globallogic.com`,
      role: 'intern',
      joinedDate: new Date(),
    });

    this.newUserName.set('');
    this.showAddForm.set(false);
  }

  removeUser(id: number): void {
    this.userService.removeUser(id);
    if (this.selectedUser()?.id === id) {
      this.selectedUser.set(null);
    }
  }
}
