// =============================================================
// UserService - Core Service demonstrating Dependency Injection
//
// Key concepts shown:
//  - Injectable decorator makes this class available for DI
//  - providedIn: 'root' creates a singleton (app-wide single instance)
//  - Services hold business logic separate from components
//  - Angular Signals used for reactive state management
// =============================================================

import { Injectable, signal, computed } from '@angular/core';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root', // Registers this service at the ROOT injector (singleton)
})
export class UserService {

  // ----- Signals (Angular 17+ reactive state) -----
  // signal() creates a reactive state container
  private _users = signal<User[]>([
    { id: 1, name: 'Alice Johnson',  email: 'alice@globallogic.com',  role: 'admin',  joinedDate: new Date('2023-01-15') },
    { id: 2, name: 'Bob Smith',      email: 'bob@globallogic.com',    role: 'user',   joinedDate: new Date('2023-03-22') },
    { id: 3, name: 'Carol Williams', email: 'carol@globallogic.com',  role: 'intern', joinedDate: new Date('2024-06-01') },
    { id: 4, name: 'David Lee',      email: 'david@globallogic.com',  role: 'intern', joinedDate: new Date('2024-06-01') },
  ]);

  // computed() derives a value from other signals (auto-updates when _users changes)
  readonly users = this._users.asReadonly();
  readonly userCount = computed(() => this._users().length);
  readonly adminUsers = computed(() => this._users().filter(u => u.role === 'admin'));

  constructor() {
    console.log('[UserService] Service instantiated — this logs ONCE because it is a singleton');
  }

  /** Get a single user by ID */
  getUserById(id: number): User | undefined {
    return this._users().find(u => u.id === id);
  }

  /** Add a new user and update the signal */
  addUser(user: Omit<User, 'id'>): void {
    const newUser: User = {
      ...user,
      id: this._users().length + 1,
    };
    // signal update triggers change detection automatically
    this._users.update(users => [...users, newUser]);
    console.log('[UserService] User added:', newUser);
  }

  /** Remove a user by ID */
  removeUser(id: number): void {
    this._users.update(users => users.filter(u => u.id !== id));
    console.log('[UserService] User removed, ID:', id);
  }
}
