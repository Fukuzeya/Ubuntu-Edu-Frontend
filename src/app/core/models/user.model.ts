export interface User {
  id: number;
  username: string;
  email: string;
  user_type: string;
  tenant_id: number;
  is_active: boolean;
  last_login?: Date;
  created_at: Date;
  updated_at: Date;
}

export interface UserProfile extends User {
  first_name?: string;
  last_name?: string;
  phone_number?: string;
  avatar_url?: string;
  roles: string[];
  permissions: string[];
}