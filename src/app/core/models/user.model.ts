// =============================================================
// User Model - Represents a User entity in the application
// Used in the Architecture demo to demonstrate DI and Services
// =============================================================

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'intern';
  joinedDate: Date;
}
