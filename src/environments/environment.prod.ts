// Production Environment Configuration
export const environment = {
  production: true,
  apiUrl: 'https://api.ubuntu-edu.co.zw/api/v1',
  appName: 'Ubuntu-Edu',
  version: '1.0.0',
  
  // Feature Flags
  features: {
    offline: true,
    whatsapp: true,
    analytics: true,
  },
  
  // API Configuration
  api: {
    timeout: 30000,
    retryAttempts: 3,
    retryDelay: 1000,
  },
  
  // Storage Keys
  storage: {
    tokenKey: 'ubuntu_edu_token',
    refreshTokenKey: 'ubuntu_edu_refresh_token',
    userKey: 'ubuntu_edu_user',
    tenantKey: 'ubuntu_edu_tenant',
  },
  
  // Pagination Defaults
  pagination: {
    defaultPageSize: 50,
    pageSizeOptions: [10, 25, 50, 100],
  },
};