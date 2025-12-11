export const API_ENDPOINTS = {
  // Authentication
  AUTH: {
    LOGIN: 'auth/login',
    LOGOUT: 'auth/logout',
    REFRESH: 'auth/refresh',
    ME: 'auth/me',
    CHANGE_PASSWORD: 'auth/change-password',
    REGISTER: 'auth/register',
  },

  // Platform Management
  PLATFORM: {
    TENANTS: 'platform/tenants',
    TENANT_BY_ID: (id: number) => `platform/tenants/${id}`,
    TENANT_BY_SUBDOMAIN: (subdomain: string) => `platform/tenants/subdomain/${subdomain}`,
    TENANT_HEALTH: (id: number) => `platform/tenants/${id}/health`,
    TENANT_STATUS: (id: number) => `platform/tenants/${id}/status`,
    TENANTS_SEARCH: 'platform/tenants/search',
    TENANTS_ATTENTION: 'platform/tenants/health/attention-required',
    ANALYTICS: {
      STATUS_BREAKDOWN: 'platform/tenants/analytics/status-breakdown',
      SCHOOL_TYPE_BREAKDOWN: 'platform/tenants/analytics/school-type-breakdown',
      GEOGRAPHIC_DISTRIBUTION: 'platform/tenants/analytics/geographic-distribution',
      GROWTH: 'platform/tenants/analytics/growth',
      CAPACITY: 'platform/tenants/analytics/capacity-utilization',
      CHURN_RISK: 'platform/tenants/analytics/churn-risk',
      OVERVIEW: 'platform/tenants/dashboard/overview',
    },
  },

  // Security
  SECURITY: {
    USERS: 'security/users',
    USER_BY_ID: (id: number) => `security/users/${id}`,
    ROLES: 'security/roles',
    ROLE_BY_ID: (id: number) => `security/roles/${id}`,
    PERMISSIONS: 'security/permissions',
    PERMISSION_BY_ID: (id: number) => `security/permissions/${id}`,
  },

  // Students
  STUDENTS: {
    LIST: 'students',
    BY_ID: (id: number) => `students/${id}`,
    SEARCH: 'students/search',
    BULK_IMPORT: 'students/bulk-import',
  },

  // Finance
  FINANCE: {
    INVOICES: 'finance/invoices',
    INVOICE_BY_ID: (id: number) => `finance/invoices/${id}`,
    PAYMENTS: 'finance/payments',
    FEE_STRUCTURES: 'finance/fee-structures',
  },

  // Dashboard
  DASHBOARD: {
    STATS: 'dashboard/stats',
    RECENT_ACTIVITY: 'dashboard/recent-activity',
  },
} as const;