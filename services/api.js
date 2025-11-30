// API service for connecting to Yesra Sew backend
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
    this.token = localStorage.getItem('token');
  }

  // Helper method to make API requests
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'API request failed');
      }

      return data;
    } catch (error) {
      throw error;
    }
  }

  // Set authentication token
  setToken(token) {
    this.token = token;
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  }

  // Clear authentication token
  clearToken() {
    this.token = null;
    localStorage.removeItem('token');
  }

  // Authentication endpoints
  async register(userData) {
    const response = await this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });

    // If registration returns a token, store it
    if (response.token) {
      this.setToken(response.token);
    }

    return response;
  }

  async login(credentials) {
    const response = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });

    // Store token if login successful
    if (response.token) {
      this.setToken(response.token);
    }

    return response;
  }

  async verifyOtp(identifier, otp) {
    const response = await this.request('/auth/verify-otp', {
      method: 'POST',
      body: JSON.stringify({ identifier, otp }),
    });

    // Store token if OTP verification successful
    if (response.token) {
      this.setToken(response.token);
    }

    return response;
  }

  async resendOtp(identifier) {
    return this.request('/auth/resend-otp', {
      method: 'POST',
      body: JSON.stringify({ identifier }),
    });
  }

  async forgotPassword(email) {
    return this.request('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  }

  async resetPassword(token, newPassword) {
    return this.request('/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify({ token, password: newPassword }),
    });
  }

  async getCurrentUser() {
    return this.request('/auth/me');
  }

  // Listings endpoints
  async getListings(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/listings?${queryString}`);
  }

  async getListingById(id) {
    return this.request(`/listings/${id}`);
  }

  async createListing(listingData) {
    return this.request('/listings/simple', {
      method: 'POST',
      body: JSON.stringify(listingData),
    });
  }

  async updateListing(id, listingData) {
    return this.request(`/listings/${id}`, {
      method: 'PUT',
      body: JSON.stringify(listingData),
    });
  }

  async deleteListing(id) {
    return this.request(`/listings/${id}`, {
      method: 'DELETE',
    });
  }

  async applyForListing(id, applicationData) {
    return this.request(`/listings/${id}/apply`, {
      method: 'POST',
      body: JSON.stringify(applicationData),
    });
  }

  async getListingComments(id) {
    return this.request(`/listings/${id}/comments`);
  }

  async addListingComment(id, comment) {
    return this.request(`/listings/${id}/comments`, {
      method: 'POST',
      body: JSON.stringify({ comment }),
    });
  }

  // Categories endpoints
  async getCategories() {
    return this.request('/categories');
  }

  async getCategoryById(id) {
    return this.request(`/categories/${id}`);
  }

  // Profile endpoints
  async getProfile() {
    return this.request('/profile');
  }

  async updateProfile(profileData) {
    return this.request('/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  }

  // Favorites endpoints
  async toggleFavorite(listingId) {
    return this.request(`/listings/${listingId}/favorite`, {
      method: 'POST',
    });
  }

  async getFavorites() {
    return this.request('/profile/favorites');
  }

  // Upload endpoint
  async uploadFile(file) {
    const formData = new FormData();
    formData.append('file', file);

    return this.request('/upload', {
      method: 'POST',
      headers: {
        // Remove Content-Type to let browser set it with boundary
        'Authorization': this.token ? `Bearer ${this.token}` : undefined,
      },
      body: formData,
    });
  }

  // Analytics endpoints
  async getUserAnalytics() {
    return this.request('/profile/analytics');
  }

  async getUserStats() {
    return this.request('/profile/stats');
  }

  async getDashboardData() {
    return this.request('/profile/dashboard');
  }

  // Public endpoints
  async getPublicListings(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/public/listings?${queryString}`);
  }

  async getPublicCategories() {
    return this.request('/public/categories');
  }

  async getSystemConfig() {
    return this.request('/public/config');
  }
  // ==========================================
  // Chat Methods
  // ==========================================

  async getConversations() {
    return this.request('/chat/conversations');
  }

  async getMessages(conversationId) {
    return this.request(`/chat/conversations/${conversationId}/messages`);
  }

  async startConversation(participantId) {
    return this.request('/chat/conversations', {
      method: 'POST',
      body: JSON.stringify({ participantId }),
    });
  }

  async sendMessage(conversationId, message) {
    return this.request(`/chat/conversations/${conversationId}/messages`, {
      method: 'POST',
      body: JSON.stringify({ message }),
    });
  }

  async getUnreadMessageCount() {
    const data = await this.request('/chat/unread-count');
    return data.unread_count || 0;
  }

  // ==========================================
  // Notification Methods
  // ==========================================

  async getNotifications() {
    return this.request('/notifications');
  }

  async markNotificationAsRead(notificationId) {
    return this.request(`/notifications/${notificationId}/read`, {
      method: 'PATCH',
    });
  }

  async markAllNotificationsAsRead() {
    return this.request('/notifications/mark-all-read', {
      method: 'POST',
    });
  }

  async getUnreadNotificationCount() {
    const data = await this.request('/notifications/unread-count');
    return data.unread_count || 0;
  }

  // ==========================================
  // Subscription Methods
  // ==========================================

  async updateSubscription(plan) {
    return this.request('/users/subscription', {
      method: 'PUT',
      body: JSON.stringify({ plan }),
    });
  }

  // ==========================================
  // Payment Methods
  // ==========================================

  async initializePayment({ planName, amount, txRef }) {
    return this.request('/payments/initialize', {
      method: 'POST',
      body: JSON.stringify({ planName, amount, txRef }),
    });
  }

  async verifyPayment(txRef) {
    return this.request(`/payments/verify/${txRef}`, {
      method: 'POST',
    });
  }

  async getPaymentStatus(txRef) {
    return this.request(`/payments/status/${txRef}`);
  }

  async getPaymentHistory(limit = 20) {
    return this.request(`/payments/history?limit=${limit}`);
  }

  // ==========================================
  // Application Methods
  // ==========================================

  async getMyApplications() {
    return this.request('/users/applications');
  }

  // ==========================================
  // Membership & Subscription Methods
  // ==========================================

  async getMembershipPlans() {
    return this.request('/membership/plans');
  }

  async createMembershipPlan(planData) {
    return this.request('/membership/plans', {
      method: 'POST',
      body: JSON.stringify(planData),
    });
  }

  async updateMembershipPlan(id, planData) {
    return this.request(`/membership/plans/${id}`, {
      method: 'PUT',
      body: JSON.stringify(planData),
    });
  }

  async deleteMembershipPlan(id) {
    return this.request(`/membership/plans/${id}`, {
      method: 'DELETE',
    });
  }

  async getUserSubscriptions(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/membership/subscriptions?${queryString}`);
  }

  async getAllSubscriptions(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/membership/subscriptions/all?${queryString}`);
  }

  async createSubscription(subscriptionData) {
    return this.request('/membership/subscriptions', {
      method: 'POST',
      body: JSON.stringify(subscriptionData),
    });
  }

  async updateSubscription(id, subscriptionData) {
    return this.request(`/membership/subscriptions/${id}`, {
      method: 'PUT',
      body: JSON.stringify(subscriptionData),
    });
  }

  async cancelSubscription(id) {
    return this.request(`/membership/subscriptions/${id}`, {
      method: 'DELETE',
    });
  }

  async getSubscriptionAnalytics() {
    return this.request('/membership/analytics');
  }

  // ==========================================
  // Company Management Methods (Admin)
  // ==========================================

  async getAllCompanies(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/companies/admin/all?${queryString}`);
  }

  async getCompanyById(id) {
    return this.request(`/companies/admin/${id}`);
  }

  async updateCompanyVerification(id, verificationData) {
    return this.request(`/companies/admin/${id}/verification`, {
      method: 'PUT',
      body: JSON.stringify(verificationData),
    });
  }

  async updateCompanyStatus(id, statusData) {
    return this.request(`/companies/admin/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify(statusData),
    });
  }

  async getCompanyAnalytics() {
    return this.request('/companies/admin/analytics');
  }

  async getCompanyListings(id, params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/companies/admin/${id}/listings?${queryString}`);
  }

  // ==========================================
  // Template Management Methods (Admin)
  // ==========================================

  async getAllTemplates(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/admin/templates?${queryString}`);
  }

  async getTemplateById(id) {
    return this.request(`/admin/templates/${id}`);
  }

  async createTemplate(templateData) {
    return this.request('/admin/templates', {
      method: 'POST',
      body: JSON.stringify(templateData),
    });
  }

  async updateTemplate(id, templateData) {
    return this.request(`/admin/templates/${id}`, {
      method: 'PUT',
      body: JSON.stringify(templateData),
    });
  }

  async deleteTemplate(id) {
    return this.request(`/admin/templates/${id}`, {
      method: 'DELETE',
    });
  }

  async getTemplatesByType(type) {
    return this.request(`/admin/templates/type/${type}`);
  }

  async duplicateTemplate(id, name) {
    return this.request(`/admin/templates/${id}/duplicate`, {
      method: 'POST',
      body: JSON.stringify({ name }),
    });
  }

  // ==========================================
  // Admin Dashboard Methods
  // ==========================================

  async getDashboardStats() {
    return this.request('/admin/dashboard/stats');
  }

  async getGrowthMetrics(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/admin/analytics/growth?${queryString}`);
  }

  async getTopCategories() {
    return this.request('/admin/analytics/categories');
  }

  async getSystemHealth() {
    return this.request('/admin/system/health');
  }

  // ==========================================
  // Price Alert Methods
  // ==========================================

  async getPriceAlerts(listingId) {
    return this.request(`/listings/${listingId}/price-alerts`);
  }

  async setPriceAlert(listingId, alertData) {
    return this.request(`/listings/${listingId}/price-alerts`, {
      method: 'POST',
      body: JSON.stringify(alertData),
    });
  }

  async removePriceAlert(listingId) {
    return this.request(`/listings/${listingId}/price-alerts`, {
      method: 'DELETE',
    });
  }

  async getAllPriceAlerts() {
    return this.request('/users/price-alerts');
  }

  // ==========================================
  // Saved Searches Methods
  // ==========================================

  async saveSearch(searchData) {
    return this.request('/users/saved-searches', {
      method: 'POST',
      body: JSON.stringify(searchData),
    });
  }

  async getSavedSearches() {
    return this.request('/users/saved-searches');
  }

  async deleteSavedSearch(searchId) {
    return this.request(`/users/saved-searches/${searchId}`, {
      method: 'DELETE',
    });
  }

  async updateSavedSearch(searchId, searchData) {
    return this.request(`/users/saved-searches/${searchId}`, {
      method: 'PUT',
      body: JSON.stringify(searchData),
    });
  }

  // ==========================================
  // Review & Rating Methods
  // ==========================================

  async getUserReviews(userId) {
    return this.request(`/users/${userId}/reviews`);
  }

  async createReview(userId, reviewData) {
    return this.request(`/users/${userId}/reviews`, {
      method: 'POST',
      body: JSON.stringify(reviewData),
    });
  }

  async updateReview(reviewId, reviewData) {
    return this.request(`/reviews/${reviewId}`, {
      method: 'PUT',
      body: JSON.stringify(reviewData),
    });
  }

  async deleteReview(reviewId) {
    return this.request(`/reviews/${reviewId}`, {
      method: 'DELETE',
    });
  }

  async getListingReviews(listingId) {
    return this.request(`/listings/${listingId}/reviews`);
  }

  // ==========================================
  // Analytics & Insights Methods
  // ==========================================

  async getListingAnalytics(listingId) {
    return this.request(`/listings/${listingId}/analytics`);
  }

  async getUserAnalytics() {
    return this.request('/users/analytics');
  }

  async getMarketTrends(category) {
    const params = category ? `?category=${category}` : '';
    return this.request(`/public/market-trends${params}`);
  }

  async getPriceComparison(listingId) {
    return this.request(`/listings/${listingId}/price-comparison`);
  }

  // ==========================================
  // Recommendation Methods
  // ==========================================

  async getRecommendedListings() {
    return this.request('/users/recommendations');
  }

  async getSimilarListings(listingId) {
    return this.request(`/listings/${listingId}/similar`);
  }

  async getTrendingListings() {
    return this.request('/public/trending');
  }

  // ==========================================
  // Trust & Verification Methods
  // ==========================================

  async verifyPhoneNumber(phoneData) {
    return this.request('/verification/phone', {
      method: 'POST',
      body: JSON.stringify(phoneData),
    });
  }

  async verifyEmail(emailData) {
    return this.request('/verification/email', {
      method: 'POST',
      body: JSON.stringify(emailData),
    });
  }

  async verifyIdentity(identityData) {
    return this.request('/verification/identity', {
      method: 'POST',
      body: JSON.stringify(identityData),
    });
  }

  async getVerificationStatus() {
    return this.request('/verification/status');
  }

  async reportUser(userId, reportData) {
    return this.request(`/users/${userId}/report`, {
      method: 'POST',
      body: JSON.stringify(reportData),
    });
  }

  async reportListing(listingId, reportData) {
    return this.request(`/listings/${listingId}/report`, {
      method: 'POST',
      body: JSON.stringify(reportData),
    });
  }
}

// Create and export a singleton instance
const apiService = new ApiService();
export default apiService;
