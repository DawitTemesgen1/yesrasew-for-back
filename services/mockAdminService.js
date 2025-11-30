// Mock admin service for testing without backend
const mockAdminService = {
  getDashboardStats: async () => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    return {
      stats: {
        totalListings: 150,
        pendingReview: 23,
        approvedListings: 120,
        rejectedListings: 7,
        totalUsers: 450,
        activeUsers: 320,
        revenue: 25000
      },
      listings: [
        // Homes
        {
          id: 1,
          title: 'Modern Apartment in Bole',
          category: 'home',
          user: 'John Doe',
          email: 'john@example.com',
          status: 'pending',
          created_at: '2024-01-15',
          price: 15000,
          views: 234,
          inquiries: 12
        },
        {
          id: 2,
          title: 'Luxury Villa in Addis Ababa',
          category: 'home',
          user: 'Sarah Johnson',
          email: 'sarah@example.com',
          status: 'approved',
          created_at: '2024-01-14',
          price: 25000,
          views: 567,
          inquiries: 28
        },
        {
          id: 3,
          title: 'Cozy Studio in Kazanchis',
          category: 'home',
          user: 'Michael Brown',
          email: 'michael@example.com',
          status: 'approved',
          created_at: '2024-01-13',
          price: 8000,
          views: 189,
          inquiries: 15
        },
        // Cars
        {
          id: 4,
          title: 'Toyota Corolla 2018',
          category: 'car',
          user: 'Jane Smith',
          email: 'jane@example.com',
          status: 'approved',
          created_at: '2024-01-14',
          price: 850000,
          views: 456,
          inquiries: 23
        },
        {
          id: 5,
          title: 'Honda Civic 2020',
          category: 'car',
          user: 'David Wilson',
          email: 'david@example.com',
          status: 'pending',
          created_at: '2024-01-12',
          price: 1200000,
          views: 234,
          inquiries: 12
        },
        {
          id: 6,
          title: 'Nissan Sentra 2017',
          category: 'car',
          user: 'Emily Davis',
          email: 'emily@example.com',
          status: 'approved',
          created_at: '2024-01-11',
          price: 650000,
          views: 189,
          inquiries: 8
        },
        // Jobs
        {
          id: 7,
          title: 'Senior Software Developer',
          category: 'job',
          user: 'TechHub Ethiopia',
          email: 'hr@techhub.et',
          status: 'approved',
          created_at: '2024-01-10',
          price: 'Birr 25,000-35,000',
          views: 567,
          applications: 45
        },
        {
          id: 8,
          title: 'Marketing Manager',
          category: 'job',
          user: 'Ethio Telecom',
          email: 'careers@ethiotelecom.et',
          status: 'pending',
          created_at: '2024-01-09',
          price: 'Birr 18,000-22,000',
          views: 234,
          applications: 28
        },
        {
          id: 9,
          title: 'Financial Analyst',
          category: 'job',
          user: 'Commercial Bank of Ethiopia',
          email: 'jobs@cbe.et',
          status: 'approved',
          created_at: '2024-01-08',
          price: 'Birr 15,000-20,000',
          views: 189,
          applications: 31
        }
      ],
      users: [
        {
          id: 1,
          name: 'John Doe',
          email: 'john@example.com',
          status: 'active',
          registered_at: '2024-01-10',
          listings_count: 5
        },
        {
          id: 2,
          name: 'Jane Smith',
          email: 'jane@example.com',
          status: 'active',
          registered_at: '2024-01-12',
          listings_count: 3
        }
      ],
      tenders: [
        {
          id: 1,
          title: 'Government Construction Project',
          category: 'Construction',
          status: 'pending',
          created_at: '2024-01-15',
          deadline: '2024-02-15',
          budget: 5000000,
          views: 234,
          applications: 12
        },
        {
          id: 2,
          title: 'School Renovation Tender',
          category: 'Education',
          status: 'approved',
          created_at: '2024-01-14',
          deadline: '2024-01-30',
          budget: 1200000,
          views: 456,
          applications: 23
        },
        {
          id: 3,
          title: 'Road Construction Project',
          category: 'Infrastructure',
          status: 'pending',
          created_at: '2024-01-13',
          deadline: '2024-03-01',
          budget: 8500000,
          views: 189,
          applications: 8
        },
        {
          id: 4,
          title: 'Hospital Equipment Supply',
          category: 'Healthcare',
          status: 'rejected',
          created_at: '2024-01-12',
          deadline: '2024-02-20',
          budget: 650000,
          views: 145,
          applications: 6
        },
        {
          id: 5,
          title: 'IT Infrastructure Development',
          category: 'Technology',
          status: 'approved',
          created_at: '2024-01-11',
          deadline: '2024-02-28',
          budget: 2300000,
          views: 312,
          applications: 15
        }
      ],
      financial: {
        totalRevenue: 25000,
        monthlyRevenue: 8500,
        pendingPayouts: 5000,
        completedPayouts: 20000,
        transactions: []
      },
      analytics: {
        pageViews: 12500,
        uniqueVisitors: 3400,
        conversionRate: 3.2,
        topCategories: [],
        userGrowth: []
      },
      settings: {
        siteMaintenance: false,
        allowRegistrations: true,
        requireApproval: true,
        maxListingsPerUser: 10
      }
    };
  },

  getPendingListings: async () => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return {
      listings: [
        {
          id: 1,
          title: 'Modern Apartment in Bole',
          category: 'Real Estate',
          user: 'John Doe',
          email: 'john@example.com',
          status: 'pending',
          created_at: '2024-01-15',
          price: 15000
        },
        {
          id: 2,
          title: 'Toyota Corolla 2018',
          category: 'Cars',
          user: 'Jane Smith',
          email: 'jane@example.com',
          status: 'pending',
          created_at: '2024-01-14',
          price: 850000
        }
      ]
    };
  },

  getAllUsers: async () => {
    await new Promise(resolve => setTimeout(resolve, 400));
    return {
      users: [
        {
          id: 1,
          name: 'John Doe',
          email: 'john@example.com',
          role: 'user',
          status: 'active',
          created_at: '2024-01-10'
        },
        {
          id: 2,
          name: 'Jane Smith',
          email: 'jane@example.com',
          role: 'user',
          status: 'active',
          created_at: '2024-01-12'
        }
      ]
    };
  },

  updateListingStatus: async (listingId, statusId, reason, adminNotes) => {
    await new Promise(resolve => setTimeout(resolve, 200));
    return { success: true };
  },

  updateUserStatus: async (userId, status, reason) => {
    await new Promise(resolve => setTimeout(resolve, 200));
    return { success: true };
  },

  deleteUser: async (userId) => {
    await new Promise(resolve => setTimeout(resolve, 200));
    return { success: true };
  }
};

export default mockAdminService;
