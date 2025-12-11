export type SchoolType = 'government_primary' | 'government_secondary' | 'private_primary' | 'private_secondary' | 'mixed';
export type TenantStatus = 'active' | 'suspended' | 'trial' | 'cancelled';

export interface Tenant {
  id: number;
  uuid: string;
  school_name: string;
  school_code: string;
  subdomain: string;
  school_type: SchoolType;
  status: TenantStatus;
  
  email: string;
  phone_number: string;
  whatsapp_number?: string;
  
  physical_address?: string;
  city: string;
  province: string;
  country: string;
  
  registration_number?: string;
  
  trial_ends_at?: string;
  subscription_ends_at?: string;
  
  max_students: number;
  max_staff: number;
  storage_limit_gb: number;
  
  has_local_server: boolean;
  local_server_id?: string;
  last_sync_at?: string;
  
  default_currency: string;
  academic_year_start_month: number;
  
  created_at: string;
  updated_at: string;
  created_by: string;
}

export interface TenantCreate {
  school_name: string;
  school_code: string;
  subdomain: string;
  school_type: SchoolType;
  
  email: string;
  phone_number: string;
  whatsapp_number?: string;
  
  physical_address?: string;
  city: string;
  province: string;
  country?: string;
  
  registration_number?: string;
  
  max_students?: number;
  max_staff?: number;
  storage_limit_gb?: number;
  
  has_local_server?: boolean;
  local_server_id?: string;
  
  default_currency?: string;
  academic_year_start_month?: number;
}

export interface TenantUpdate {
  school_name?: string;
  email?: string;
  phone_number?: string;
  whatsapp_number?: string;
  physical_address?: string;
  city?: string;
  province?: string;
  max_students?: number;
  max_staff?: number;
  storage_limit_gb?: number;
  default_currency?: string;
  academic_year_start_month?: number;
}

export interface TenantStatusUpdate {
  status: TenantStatus;
  reason?: string;
}