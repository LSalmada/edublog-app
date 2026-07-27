export type UserRole = 'teacher' | 'student';

export type AuthenticatedUser = {
  email: string;
  id: number;
  name: string;
  role: UserRole;
};

export type AuthSession = {
  token: string;
  user: AuthenticatedUser;
};

export type LoginCredentials = {
  email: string;
  password: string;
};
