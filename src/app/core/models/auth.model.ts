export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
  user_id: number;
  username: string;
  email: string;
  tenant_id: number;
  roles: string[];
  permissions: string[];
}

export interface TokenRefreshRequest {
  refresh_token: string;
}

export interface PasswordChangeRequest {
  current_password: string;
  new_password: string;
}

export interface UserCreateRequest {
  username: string;
  email: string;
  password: string;
  user_type: 'teacher' | 'parent' | 'admin';
  teacher_id?: number;
  parent_id?: number;
}