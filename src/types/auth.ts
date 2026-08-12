import { UserRole } from './ccms';

export interface UserProfile {
  id: string;
  name: string;
  role: UserRole;
  mobile?: string;
  email?: string;
  empCode?: string;
  designation?: string;
  department?: string;
  zone?: string;
  wardNo?: number;
  avatarUrl?: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  currentUser: UserProfile | null;
}
