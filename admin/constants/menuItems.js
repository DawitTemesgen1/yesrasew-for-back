export const MENU_ITEMS = [
  // Core Features
  { id: 0, icon: 'Dashboard', label: 'dashboard', category: 'basic' },
  { id: 1, icon: 'Assignment', label: 'tender', category: 'basic' },
  { id: 2, icon: 'Home', label: 'home', category: 'basic' },
  { id: 3, icon: 'DirectionsCar', label: 'cars', category: 'basic' },
  { id: 4, icon: 'Work', label: 'jobs', category: 'basic' },
  { id: 5, icon: 'ManageHome', label: 'homepageManagement', category: 'basic' },
  { id: 6, icon: 'Category', label: 'categories', category: 'basic' },
  { id: 7, icon: 'Business', label: 'companies', category: 'basic' },
  
  // Premium Features
  { id: 8, icon: 'TrendingUp', label: 'analytics', category: 'premium' },
  { id: 9, icon: 'Settings', label: 'systemSettings', category: 'premium' },
    { id: 10, icon: 'Payments', label: 'financial', category: 'premium' },
  { id: 11, icon: 'Email', label: 'communication', category: 'premium' },
  { id: 12, icon: 'Security', label: 'contentModeration', category: 'premium' },
  { id: 13, icon: 'CardMembership', label: 'membership', category: 'premium' },
  { id: 16, icon: 'BarChart', label: 'reports', category: 'premium' },
  { id: 14, icon: 'Gavel', label: 'legalCompliance', category: 'premium' },
  { id: 15, icon: 'Smartphone', label: 'mobileApp', category: 'premium' },
  { id: 17, icon: 'People', label: 'userManagement', category: 'premium' },
  
  // Ultimate Features
  { id: 18, icon: 'Security', label: 'security', category: 'ultimate' },
  { id: 19, icon: 'Backup', label: 'backup', category: 'ultimate' },
  { id: 20, icon: 'Api', label: 'apiManagement', category: 'ultimate' },
  { id: 21, icon: 'Support', label: 'support', category: 'ultimate' },
  { id: 22, icon: 'TrendingUp', label: 'advancedAnalytics', category: 'ultimate' },
  { id: 23, icon: 'PlayArrow', label: 'workflow', category: 'ultimate' },
  { id: 24, icon: 'Email', label: 'notifications', category: 'ultimate' },
  { id: 25, icon: 'Api', label: 'integrations', category: 'ultimate' },
  { id: 26, icon: 'Help', label: 'help', category: 'ultimate' },
];

export const CATEGORIES = {
  basic: { label: 'basic', color: '#4CAF50' },
  premium: { label: 'premium', color: '#2196F3' },
  ultimate: { label: 'ultimate', color: '#FF9800' },
};

export const STATUS_COLORS = {
  pending: 'warning',
  approved: 'success',
  rejected: 'error',
  active: 'success',
  inactive: 'default',
  completed: 'success',
  failed: 'error',
  processing: 'info',
};
