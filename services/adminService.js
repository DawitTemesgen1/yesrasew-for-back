import api from './api';

const adminService = {
  // Dashboard
  getDashboardStats: async () => {
    const response = await api.get('/admin/dashboard/stats');
    return response.data;
  },

  getPendingListings: async (params = {}) => {
    const response = await api.get('/admin/verification/pending', { params });
    return response.data;
  },

  getAllUsers: async (params = {}) => {
    const response = await api.get('/admin/users', { params });
    return response.data;
  },

  updateListingStatus: async (listingId, statusId, reason, adminNotes) => {
    const response = await api.put(`/admin/verification/${listingId}/status`, {
      statusId,
      reason,
      adminNotes
    });
    return response.data;
  },

  updateUserStatus: async (userId, status, reason) => {
    const response = await api.put(`/admin/users/${userId}/status`, { status, reason });
    return response.data;
  },

  deleteUser: async (userId) => {
    const response = await api.delete(`/admin/users/${userId}`);
    return response.data;
  },

  // Analytics
  getAnalytics: async () => {
    const response = await api.get('/admin/analytics');
    return response.data;
  },

  getRevenueAnalytics: async (params = {}) => {
    const response = await api.get('/admin/analytics/revenue', { params });
    return response.data;
  },

  getUserGrowth: async (params = {}) => {
    const response = await api.get('/admin/analytics/user-growth', { params });
    return response.data;
  },

  getCategoryPerformance: async (params = {}) => {
    const response = await api.get('/admin/analytics/categories', { params });
    return response.data;
  },

  // System Settings
  getSystemSettings: async () => {
    const response = await api.get('/admin/settings');
    return response.data;
  },

  updateSystemSettings: async (settings) => {
    const response = await api.put('/admin/settings', settings);
    return response.data;
  },

  // Communication
  sendAnnouncement: async (announcement) => {
    const response = await api.post('/admin/announcements', announcement);
    return response.data;
  },

  getAnnouncements: async (params = {}) => {
    const response = await api.get('/admin/announcements', { params });
    return response.data;
  },

  // Financial
  getTransactions: async (params = {}) => {
    const response = await api.get('/admin/transactions', { params });
    return response.data;
  },

  getRevenue: async (params = {}) => {
    const response = await api.get('/admin/revenue', { params });
    return response.data;
  },

  getPayouts: async (params = {}) => {
    const response = await api.get('/admin/payouts', { params });
    return response.data;
  },

  // Content Moderation
  getReportedListings: async (params = {}) => {
    const response = await api.get('/admin/reports/listings', { params });
    return response.data;
  },

  getFlaggedUsers: async (params = {}) => {
    const response = await api.get('/admin/reports/users', { params });
    return response.data;
  },

  updateReportStatus: async (reportId, status) => {
    const response = await api.put(`/admin/reports/${reportId}`, { status });
    return response.data;
  },

  // Categories
  getCategories: async (params = {}) => {
    const response = await api.get('/admin/categories', { params });
    return response.data;
  },

  createCategory: async (category) => {
    const response = await api.post('/admin/categories', category);
    return response.data;
  },

  updateCategory: async (categoryId, category) => {
    const response = await api.put(`/admin/categories/${categoryId}`, category);
    return response.data;
  },

  deleteCategory: async (categoryId) => {
    const response = await api.delete(`/admin/categories/${categoryId}`);
    return response.data;
  },

  // Membership Plans
  getMembershipPlans: async (params = {}) => {
    const response = await api.get('/admin/membership-plans', { params });
    return response.data;
  },

  createMembershipPlan: async (plan) => {
    const response = await api.post('/admin/membership-plans', plan);
    return response.data;
  },

  updateMembershipPlan: async (planId, plan) => {
    const response = await api.put(`/admin/membership-plans/${planId}`, plan);
    return response.data;
  },

  deleteMembershipPlan: async (planId) => {
    const response = await api.delete(`/admin/membership-plans/${planId}`);
    return response.data;
  },

  // Featured Listings
  getFeaturedListings: async (params = {}) => {
    const response = await api.get('/admin/featured-listings', { params });
    return response.data;
  },

  featureListing: async (listingId, duration) => {
    const response = await api.post(`/admin/listings/${listingId}/feature`, { duration });
    return response.data;
  },

  unfeatureListing: async (listingId) => {
    const response = await api.delete(`/admin/listings/${listingId}/feature`);
    return response.data;
  },

  // Reviews
  getPendingReviews: async (params = {}) => {
    const response = await api.get('/admin/reviews/pending', { params });
    return response.data;
  },

  approveReview: async (reviewId) => {
    const response = await api.put(`/admin/reviews/${reviewId}/approve`);
    return response.data;
  },

  rejectReview: async (reviewId) => {
    const response = await api.put(`/admin/reviews/${reviewId}/reject`);
    return response.data;
  },

  // User Roles
  getUserRoles: async (params = {}) => {
    const response = await api.get('/admin/user-roles', { params });
    return response.data;
  },

  updateUserRole: async (userId, roleId) => {
    const response = await api.put(`/admin/users/${userId}/role`, { role_id: roleId });
    return response.data;
  },

  getPermissions: async (params = {}) => {
    const response = await api.get('/admin/permissions', { params });
    return response.data;
  },

  updatePermissions: async (roleId, permissions) => {
    const response = await api.put(`/admin/roles/${roleId}/permissions`, { permissions });
    return response.data;
  },

  // Email Templates
  getEmailTemplates: async (params = {}) => {
    const response = await api.get('/admin/email-templates', { params });
    return response.data;
  },

  createEmailTemplate: async (template) => {
    const response = await api.post('/admin/email-templates', template);
    return response.data;
  },

  updateEmailTemplate: async (templateId, template) => {
    const response = await api.put(`/admin/email-templates/${templateId}`, template);
    return response.data;
  },

  deleteEmailTemplate: async (templateId) => {
    const response = await api.delete(`/admin/email-templates/${templateId}`);
    return response.data;
  },

  // Backup
  createBackup: async () => {
    const response = await api.post('/admin/backup/create');
    return response.data;
  },

  getBackups: async (params = {}) => {
    const response = await api.get('/admin/backups', { params });
    return response.data;
  },

  restoreBackup: async (backupId) => {
    const response = await api.post(`/admin/backup/${backupId}/restore`);
    return response.data;
  },

  // Security
  getSecuritySettings: async () => {
    const response = await api.get('/admin/security');
    return response.data;
  },

  updateSecuritySettings: async (settings) => {
    const response = await api.put('/admin/security', settings);
    return response.data;
  },

  getSecurityLogs: async (params = {}) => {
    const response = await api.get('/admin/security/logs', { params });
    return response.data;
  },

  // API Management
  getApiKeys: async (params = {}) => {
    const response = await api.get('/admin/api-keys', { params });
    return response.data;
  },

  createApiKey: async (keyData) => {
    const response = await api.post('/admin/api-keys', keyData);
    return response.data;
  },

  deleteApiKey: async (keyId) => {
    const response = await api.delete(`/admin/api-keys/${keyId}`);
    return response.data;
  },

  getApiUsage: async (params = {}) => {
    const response = await api.get('/admin/api-usage', { params });
    return response.data;
  },

  // SEO & Marketing
  getSeoSettings: async () => {
    const response = await api.get('/admin/seo');
    return response.data;
  },

  updateSeoSettings: async (settings) => {
    const response = await api.put('/admin/seo', settings);
    return response.data;
  },

  getMarketingCampaigns: async (params = {}) => {
    const response = await api.get('/admin/campaigns', { params });
    return response.data;
  },

  createCampaign: async (campaign) => {
    const response = await api.post('/admin/campaigns', campaign);
    return response.data;
  },

  // Support
  getSupportTickets: async (params = {}) => {
    const response = await api.get('/admin/support/tickets', { params });
    return response.data;
  },

  updateTicketStatus: async (ticketId, status) => {
    const response = await api.put(`/admin/support/tickets/${ticketId}`, { status });
    return response.data;
  },

  getKnowledgeBase: async (params = {}) => {
    const response = await api.get('/admin/knowledge-base', { params });
    return response.data;
  },

  createKnowledgeArticle: async (article) => {
    const response = await api.post('/admin/knowledge-base', article);
    return response.data;
  },

  // Advanced Analytics
  getRealTimeMetrics: async () => {
    const response = await api.get('/admin/analytics/realtime');
    return response.data;
  },

  getTopPages: async (params = {}) => {
    const response = await api.get('/admin/analytics/top-pages', { params });
    return response.data;
  },

  // Multi-tenancy
  getTenants: async (params = {}) => {
    const response = await api.get('/admin/tenants', { params });
    return response.data;
  },

  createTenant: async (tenant) => {
    const response = await api.post('/admin/tenants', tenant);
    return response.data;
  },

  getResourceAllocation: async () => {
    const response = await api.get('/admin/resource-allocation');
    return response.data;
  },

  // Workflow Automation
  getAutomationRules: async (params = {}) => {
    const response = await api.get('/admin/automation/rules', { params });
    return response.data;
  },

  createAutomationRule: async (rule) => {
    const response = await api.post('/admin/automation/rules', rule);
    return response.data;
  },

  updateAutomationRule: async (ruleId, rule) => {
    const response = await api.put(`/admin/automation/rules/${ruleId}`, rule);
    return response.data;
  },

  getAutomationHistory: async (params = {}) => {
    const response = await api.get('/admin/automation/history', { params });
    return response.data;
  },

  // Mobile App
  getAppVersions: async (params = {}) => {
    const response = await api.get('/admin/mobile/versions', { params });
    return response.data;
  },

  releaseAppVersion: async (version) => {
    const response = await api.post('/admin/mobile/release', version);
    return response.data;
  },

  getAppAnalytics: async (params = {}) => {
    const response = await api.get('/admin/mobile/analytics', { params });
    return response.data;
  },

  // Legal & Compliance
  getComplianceDocuments: async (params = {}) => {
    const response = await api.get('/admin/compliance/documents', { params });
    return response.data;
  },

  uploadComplianceDocument: async (document) => {
    const response = await api.post('/admin/compliance/documents', document);
    return response.data;
  },

  getAuditTrail: async (params = {}) => {
    const response = await api.get('/admin/compliance/audit-trail', { params });
    return response.data;
  }
};

export default adminService;
