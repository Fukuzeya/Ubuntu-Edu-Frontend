export const PERMISSIONS = {
  // Platform Management
  PLATFORM: {
    TENANT_VIEW: 'platform:tenant:view',
    TENANT_CREATE: 'platform:tenant:create',
    TENANT_UPDATE: 'platform:tenant:update',
    TENANT_DELETE: 'platform:tenant:delete',
    TENANT_STATUS_UPDATE: 'platform:tenant:status:update',
    ANALYTICS_VIEW: 'platform:analytics:view',
  },

  // Students
  STUDENTS: {
    VIEW: 'student:view',
    CREATE: 'student:create',
    UPDATE: 'student:update',
    DELETE: 'student:delete',
    IMPORT: 'student:import',
    EXPORT: 'student:export',
  },

  // Finance
  FINANCE: {
    VIEW: 'finance:view',
    INVOICE_CREATE: 'finance:invoice:create',
    INVOICE_UPDATE: 'finance:invoice:update',
    INVOICE_DELETE: 'finance:invoice:delete',
    PAYMENT_RECORD: 'finance:payment:record',
    PAYMENT_APPROVE: 'finance:payment:approve',
    FEE_STRUCTURE_MANAGE: 'finance:fee-structure:manage',
  },

  // Security
  SECURITY: {
    USER_VIEW: 'security:user:view',
    USER_CREATE: 'security:user:create',
    USER_UPDATE: 'security:user:update',
    USER_DELETE: 'security:user:delete',
    ROLE_VIEW: 'security:role:view',
    ROLE_MANAGE: 'security:role:manage',
    PERMISSION_VIEW: 'security:permission:view',
    PERMISSION_MANAGE: 'security:permission:manage',
  },

  // Staff
  STAFF: {
    VIEW: 'staff:view',
    CREATE: 'staff:create',
    UPDATE: 'staff:update',
    DELETE: 'staff:delete',
  },

  // Super Admin
  ALL: '*:*',
} as const;