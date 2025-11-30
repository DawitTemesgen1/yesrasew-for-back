import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Box, Typography, CircularProgress, Alert
} from '@mui/material';

// Import screen components
import DashboardScreen from './components/DashboardScreen';
import TenderScreen from './components/TenderScreen';
import AnalyticsScreen from './components/AnalyticsScreen';
import SystemSettingsScreen from './components/SystemSettingsScreen';
import FinancialScreen from './components/FinancialScreen';
import HomeScreen from './components/HomeScreen';
import CarsScreen from './components/CarsScreen';
import JobsScreen from './components/JobsScreen';
import CategoriesScreen from './components/CategoriesScreen';
import AdminHomepage from './components/AdminHomepage';
import HomepageManagementScreen from './components/HomepageManagementScreen';
import CommunicationScreen from './components/CommunicationScreen';
import ContentModerationScreen from './components/ContentModerationScreen';
import MembershipScreen from './components/MembershipScreen';
import LegalComplianceScreen from './components/LegalComplianceScreen';
import MobileAppScreen from './components/MobileAppScreen';
import ReportsScreen from './components/ReportsScreen';
import UserManagementScreen from './components/UserManagementScreen';
import SecurityScreen from './components/SecurityScreen';
import BackupScreen from './components/BackupScreen';
import ApiManagementScreen from './components/ApiManagementScreen';
import SupportScreen from './components/SupportScreen';
import AdvancedAnalyticsScreen from './components/AdvancedAnalyticsScreen';
import WorkflowScreen from './components/WorkflowScreen';
import NotificationScreen from './components/NotificationScreen';
import IntegrationScreen from './components/IntegrationScreen';
import HelpScreen from './components/HelpScreen';
import CompaniesScreen from './components/CompaniesScreen';

// Import layout components
import ResponsiveAdminLayout from './ResponsiveAdminLayout';

// Import constants and utilities
import { MENU_ITEMS } from './constants/menuItems';

// Import services
import adminService from '../services/adminService';
import mockAdminService from '../services/mockAdminService';

const AdminDashboard = () => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedItems, setSelectedItems] = useState([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [dataLoaded, setDataLoaded] = useState(false);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState({
    totalListings: 0,
    pendingReview: 0,
    approvedListings: 0,
    rejectedListings: 0,
    totalUsers: 0,
    activeUsers: 0,
    revenue: 0
  });
  const [listings, setListings] = useState([]);
  const [users, setUsers] = useState([]);
  const [tenders, setTenders] = useState([]);
  const [financialData, setFinancialData] = useState({
    totalRevenue: 0,
    monthlyRevenue: 0,
    pendingPayouts: 0,
    completedPayouts: 0,
    transactions: []
  });
  const [analyticsData, setAnalyticsData] = useState({
    pageViews: 0,
    uniqueVisitors: 0,
    conversionRate: 0,
    topCategories: [],
    userGrowth: []
  });
  const [systemSettings, setSystemSettings] = useState({
    siteMaintenance: false,
    allowRegistrations: true,
    requireApproval: true,
    maxListingsPerUser: 10
  });

  // Fetch data on component mount
  const fetchDashboardData = useCallback(async () => {
    try {
      setLoading(true);
      
      // In development, use mock data
      if (process.env.NODE_ENV === 'development') {
        const mockData = await mockAdminService.getDashboardStats();
        setStats(mockData.stats);
        setListings(mockData.listings);
        setUsers(mockData.users);
        setTenders(mockData.tenders || []);
        setFinancialData(mockData.financial || financialData);
        setAnalyticsData(mockData.analytics || analyticsData);
        setSystemSettings(mockData.settings || systemSettings);
      } else {
        // In production, use real API
        const data = await adminService.getDashboardStats();
        setStats(data.stats);
        setListings(data.listings);
        setUsers(data.users);
        setTenders(data.tenders || []);
        setFinancialData(data.financial || financialData);
        setAnalyticsData(data.analytics || analyticsData);
        setSystemSettings(data.settings || systemSettings);
      }
      setDataLoaded(true);
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      setError('Failed to load dashboard data');
      setDataLoaded(true);
    } finally {
      setLoading(false);
    }
  }, [financialData, analyticsData, systemSettings]);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  const handleRefresh = async () => {
    await fetchDashboardData();
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const handleFilter = (status) => {
    setFilterStatus(status);
  };

  const handleItemSelect = (itemId) => {
    setSelectedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const handleBulkAction = (action) => {
    console.log(`Bulk action: ${action} on items:`, selectedItems);
    // Implement bulk actions (approve, reject, delete, etc.)
  };

  const handleDialogOpen = () => {
    setDialogOpen(true);
  };

  const handleDialogClose = () => {
    setDialogOpen(false);
  };

  // Memoized filtered data
  const filteredTenders = useMemo(() => {
    return tenders.filter(tender => {
      const matchesSearch = tender.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          tender.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = filterStatus === 'all' || tender.status === filterStatus;
      return matchesSearch && matchesFilter;
    });
  }, [tenders, searchTerm, filterStatus]);

  const renderActiveScreen = () => {
    const commonProps = {
      t,
      handleRefresh,
      refreshing: loading,
      searchTerm,
      setSearchTerm: handleSearch,
      filterStatus,
      setFilterStatus: handleFilter,
      selectedItems,
      setSelectedItems: handleItemSelect,
      onBulkAction: handleBulkAction,
      onDialogOpen: handleDialogOpen,
      dialogOpen,
      onDialogClose: handleDialogClose,
      stats,
      listings,
      users,
      tenders,
      financialData,
      analyticsData,
      systemSettings
    };

    switch (activeTab) {
      case 0: // Dashboard (New Admin Homepage)
        return (
          <AdminHomepage
            {...commonProps}
            stats={stats}
            listings={listings}
            users={users}
            tenders={tenders}
          />
        );
      
      case 1: // Tenders
        return (
          <TenderScreen
            {...commonProps}
            tenders={filteredTenders}
            stats={stats}
          />
        );
      
      case 2: // Homepage (Home Listings)
        return (
          <HomeScreen
            {...commonProps}
            homes={listings.filter(l => l.category === 'home')}
            stats={stats}
          />
        );
      
      case 3: // Cars
        return (
          <CarsScreen
            {...commonProps}
            cars={listings.filter(l => l.category === 'car')}
            stats={stats}
          />
        );
      
      case 4: // Jobs
        return (
          <JobsScreen
            {...commonProps}
            jobs={listings.filter(l => l.category === 'job')}
            stats={stats}
          />
        );
      
      case 5: // Homepage Management
        return (
          <HomepageManagementScreen
            {...commonProps}
            stats={stats}
          />
        );
      
      case 6: // Categories
        return (
          <CategoriesScreen
            {...commonProps}
            stats={stats}
          />
        );
      
      case 7: // Companies
        return (
          <CompaniesScreen
            {...commonProps}
          />
        );
      
      case 8: // Analytics
        return (
          <AnalyticsScreen
            {...commonProps}
            analyticsData={analyticsData}
            listings={listings}
            users={users}
          />
        );
      
      case 9: // System Settings
        return (
          <SystemSettingsScreen
            {...commonProps}
            settings={systemSettings}
            onSettingsChange={(newSettings) => setSystemSettings(newSettings)}
          />
        );
      
      case 10: // Financial
        return (
          <FinancialScreen
            {...commonProps}
            financialData={financialData}
            transactions={financialData.transactions}
          />
        );
      
      case 11: // Communication
        return (
          <CommunicationScreen
            {...commonProps}
          />
        );
      
      case 12: // Content Moderation
        return (
          <ContentModerationScreen
            {...commonProps}
          />
        );
      
      case 13: // Membership
        return (
          <MembershipScreen
            {...commonProps}
          />
        );
      
      case 14: // Legal Compliance
        return (
          <LegalComplianceScreen
            {...commonProps}
          />
        );
      
      case 15: // Mobile App
        return (
          <MobileAppScreen
            {...commonProps}
          />
        );
      
      case 16: // Reports
        return (
          <ReportsScreen
            {...commonProps}
          />
        );
      
      case 17: // User Management
        return (
          <UserManagementScreen
            {...commonProps}
          />
        );
      
      case 18: // Security
        return (
          <SecurityScreen
            {...commonProps}
          />
        );
      
      case 19: // Backup
        return (
          <BackupScreen
            {...commonProps}
          />
        );
      
      case 20: // API Management
        return (
          <ApiManagementScreen
            {...commonProps}
          />
        );
      
      case 21: // Support
        return (
          <SupportScreen
            {...commonProps}
          />
        );
      
      case 22: // Advanced Analytics
        return (
          <AdvancedAnalyticsScreen
            {...commonProps}
          />
        );
      
      case 23: // Workflow
        return (
          <WorkflowScreen
            {...commonProps}
          />
        );
      
      case 24: // Notifications
        return (
          <NotificationScreen
            {...commonProps}
          />
        );
      
      case 25: // Integration
        return (
          <IntegrationScreen
            {...commonProps}
          />
        );
      
      case 26: // Help
        return (
          <HelpScreen
            {...commonProps}
          />
        );
      
      default:
        return (
          <Box sx={{ p: 3 }}>
            <Typography variant="h6">
              {t('comingSoon')}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {t('featureUnderDevelopment')}
            </Typography>
          </Box>
        );
    }
  };

  // Only show loading state on initial load, not on refresh
  if (!dataLoaded) {
    return (
      <ResponsiveAdminLayout
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        drawerOpen={drawerOpen}
        setDrawerOpen={setDrawerOpen}
        menuItems={MENU_ITEMS}
        t={t}
      >
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
          <Box sx={{ textAlign: 'center' }}>
            <CircularProgress size={40} sx={{ mb: 2 }} />
            <Typography variant="body1" color="text.secondary">
              Loading dashboard data...
            </Typography>
          </Box>
        </Box>
      </ResponsiveAdminLayout>
    );
  }

  if (error) {
    return (
      <ResponsiveAdminLayout
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        drawerOpen={drawerOpen}
        setDrawerOpen={setDrawerOpen}
        menuItems={MENU_ITEMS}
        t={t}
      >
        <Alert severity="error" sx={{ m: 2 }}>
          {error}
        </Alert>
      </ResponsiveAdminLayout>
    );
  }

  return (
    <ResponsiveAdminLayout
      activeTab={activeTab}
      setActiveTab={handleTabChange}
      drawerOpen={drawerOpen}
      setDrawerOpen={setDrawerOpen}
      menuItems={MENU_ITEMS}
      t={t}
    >
      <Box sx={{ minHeight: '400px' }}>
        {renderActiveScreen()}
      </Box>
    </ResponsiveAdminLayout>
  );
};

export default AdminDashboard;
