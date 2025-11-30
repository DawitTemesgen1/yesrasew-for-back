import React, { useState } from 'react';
import {
  Box, Grid, Card, CardContent, Typography, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, Button, Chip,
  TextField, FormControl, InputLabel, Select, MenuItem, IconButton,
  Switch, FormControlLabel, Dialog, DialogTitle, DialogContent,
  DialogActions, Avatar, Badge, Tabs, Tab, Divider, List, ListItem,
  ListItemText, ListItemIcon, ListItemSecondaryAction, Alert,
  LinearProgress, Paper, Stack, Tooltip, Accordion, AccordionSummary,
  AccordionDetails
} from '@mui/material';
import {
  Search, Refresh, Visibility, Edit, Delete, CheckCircle, Cancel,
  Add, People, Person, PersonAdd, PersonRemove, Block, Lock,
  Security, Email, Phone, LocationOn, CalendarToday, ExpandMore,
  Star, TrendingUp, Assessment, FilterList, MoreVert,
  Verified, Pending, Error, AdminPanelSettings, SupervisorAccount,
  Group, Business, School, Work, AssignmentInd
} from '@mui/icons-material';

const UserManagementScreen = ({ t, handleRefresh, refreshing, searchTerm, setSearchTerm, filterStatus, setFilterStatus }) => {
  const [selectedItems, setSelectedItems] = useState([]);
  const [activeTab, setActiveTab] = useState(0);
  const [userDialog, setUserDialog] = useState(false);
  const [roleDialog, setRoleDialog] = useState(false);

  const users = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john.doe@email.com',
      phone: '+251911234567',
      role: 'admin',
      status: 'active',
      joined_at: '2024-01-01',
      last_login: '2024-01-15 14:30',
      location: 'Addis Ababa, Ethiopia',
      verification_status: 'verified',
      membership_plan: 'Premium',
      listings_count: 12,
      messages_count: 89,
      profile_completion: 95
    },
    {
      id: 2,
      name: 'Sarah Wilson',
      email: 'sarah.wilson@email.com',
      phone: '+251911234568',
      role: 'premium_user',
      status: 'active',
      joined_at: '2023-12-15',
      last_login: '2024-01-15 12:15',
      location: 'Bahir Dar, Ethiopia',
      verification_status: 'verified',
      membership_plan: 'Professional',
      listings_count: 45,
      messages_count: 234,
      profile_completion: 100
    },
    {
      id: 3,
      name: 'Mike Johnson',
      email: 'mike.johnson@email.com',
      phone: '+251911234569',
      role: 'user',
      status: 'active',
      joined_at: '2023-11-20',
      last_login: '2024-01-14 18:45',
      location: 'Hawassa, Ethiopia',
      verification_status: 'pending',
      membership_plan: 'Basic',
      listings_count: 3,
      messages_count: 12,
      profile_completion: 60
    },
    {
      id: 4,
      name: 'Emily Brown',
      email: 'emily.brown@email.com',
      phone: '+251911234570',
      role: 'user',
      status: 'suspended',
      joined_at: '2023-10-01',
      last_login: '2024-01-10 09:30',
      location: 'Mekelle, Ethiopia',
      verification_status: 'verified',
      membership_plan: 'Basic',
      listings_count: 8,
      messages_count: 34,
      profile_completion: 75
    },
    {
      id: 5,
      name: 'David Lee',
      email: 'david.lee@email.com',
      phone: '+251911234571',
      role: 'moderator',
      status: 'active',
      joined_at: '2023-09-15',
      last_login: '2024-01-15 16:20',
      location: 'Dire Dawa, Ethiopia',
      verification_status: 'verified',
      membership_plan: 'Premium',
      listings_count: 156,
      messages_count: 892,
      profile_completion: 100
    }
  ];

  const userRoles = [
    {
      id: 1,
      name: 'Super Admin',
      description: 'Full system access and control',
      permissions: ['all'],
      user_count: 2,
      color: '#F44336'
    },
    {
      id: 2,
      name: 'Admin',
      description: 'Administrative access to most features',
      permissions: ['users', 'content', 'analytics', 'reports'],
      user_count: 5,
      color: '#FF9800'
    },
    {
      id: 3,
      name: 'Moderator',
      description: 'Content moderation and user support',
      permissions: ['content_moderation', 'user_support'],
      user_count: 12,
      color: '#2196F3'
    },
    {
      id: 4,
      name: 'Premium User',
      description: 'Enhanced features and priority support',
      permissions: ['premium_features'],
      user_count: 450,
      color: '#4CAF50'
    },
    {
      id: 5,
      name: 'User',
      description: 'Standard platform access',
      permissions: ['basic_features'],
      user_count: 1250,
      color: '#9C27B0'
    }
  ];

  const userActivity = [
    {
      id: 1,
      metric: 'Daily Active Users',
      value: 12543,
      change: '+12.5%',
      trend: 'up',
      date_range: 'Last 30 days'
    },
    {
      id: 2,
      metric: 'New Registrations',
      value: 234,
      change: '+8.2%',
      trend: 'up',
      date_range: 'Last 7 days'
    },
    {
      id: 3,
      metric: 'Profile Completion',
      value: '78.5%',
      change: '+3.1%',
      trend: 'up',
      date_range: 'Current'
    },
    {
      id: 4,
      metric: 'Verification Rate',
      value: '89.2%',
      change: '+1.5%',
      trend: 'up',
      date_range: 'Last 30 days'
    }
  ];

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes((searchTerm || '').toLowerCase()) ||
      user.email.toLowerCase().includes((searchTerm || '').toLowerCase()) ||
      user.role.toLowerCase().includes((searchTerm || '').toLowerCase());
    const matchesFilter = filterStatus === 'all' || user.status === filterStatus;
    const matchesTab = activeTab === 0 ||
      (activeTab === 1 && user.role === 'admin') ||
      (activeTab === 2 && user.role === 'moderator') ||
      (activeTab === 3 && user.role === 'premium_user') ||
      (activeTab === 4 && user.role === 'user');
    return matchesSearch && matchesFilter && matchesTab;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'success';
      case 'suspended': return 'error';
      case 'pending': return 'warning';
      case 'inactive': return 'default';
      default: return 'default';
    }
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case 'admin': return <AdminPanelSettings sx={{ fontSize: 20 }} />;
      case 'moderator': return <SupervisorAccount sx={{ fontSize: 20 }} />;
      case 'premium_user': return <Star sx={{ fontSize: 20 }} />;
      case 'user': return <Person sx={{ fontSize: 20 }} />;
      default: return <Person sx={{ fontSize: 20 }} />;
    }
  };

  const getVerificationIcon = (status) => {
    switch (status) {
      case 'verified': return <CheckCircle sx={{ fontSize: 20, color: 'success.main' }} />;
      case 'pending': return <Pending sx={{ fontSize: 20, color: 'warning.main' }} />;
      case 'rejected': return <Error sx={{ fontSize: 20, color: 'error.main' }} />;
      default: return <Pending sx={{ fontSize: 20 }} />;
    }
  };

  const handleItemSelect = (userId) => {
    setSelectedItems(prev =>
      prev.includes(userId)
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  const handleBulkAction = (action) => {
    console.log(`Bulk action: ${action} on users:`, selectedItems);
  };

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const handleSuspendUser = (userId) => {
    console.log(`Suspend user: ${userId}`);
  };

  const handleActivateUser = (userId) => {
    console.log(`Activate user: ${userId}`);
  };

  const handleVerifyUser = (userId) => {
    console.log(`Verify user: ${userId}`);
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" fontWeight="bold">
          User Management
        </Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button variant="outlined" startIcon={<AssignmentInd />} onClick={() => setRoleDialog(true)}>
            Manage Roles
          </Button>
          <Button variant="contained" startIcon={<PersonAdd />} onClick={() => setUserDialog(true)}>
            Add User
          </Button>
        </Box>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <People sx={{ fontSize: 40, color: '#2196F3', mb: 1 }} />
              <Typography variant="h5" fontWeight="bold">1,719</Typography>
              <Typography variant="body2" color="text.secondary">Total Users</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <TrendingUp sx={{ fontSize: 40, color: '#4CAF50', mb: 1 }} />
              <Typography variant="h5" fontWeight="bold">12.5%</Typography>
              <Typography variant="body2" color="text.secondary">Growth Rate</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Verified sx={{ fontSize: 40, color: '#FF9800', mb: 1 }} />
              <Typography variant="h5" fontWeight="bold">89.2%</Typography>
              <Typography variant="body2" color="text.secondary">Verified Users</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Assessment sx={{ fontSize: 40, color: '#9C27B0', mb: 1 }} />
              <Typography variant="h5" fontWeight="bold">78.5%</Typography>
              <Typography variant="body2" color="text.secondary">Profile Completion</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* User Activity Section */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            User Activity Overview
          </Typography>
          <Grid container spacing={2}>
            {userActivity.map((activity) => (
              <Grid item xs={12} sm={6} md={3} key={activity.id}>
                <Paper variant="outlined" sx={{ p: 2 }}>
                  <Typography variant="h6" fontWeight="bold">
                    {activity.value}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {activity.metric}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                    <Chip
                      label={activity.change}
                      color={activity.trend === 'up' ? 'success' : 'error'}
                      size="small"
                    />
                    <Typography variant="caption" color="text.secondary" sx={{ ml: 1 }}>
                      {activity.date_range}
                    </Typography>
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>

      {/* Tabs for User Roles */}
      <Card sx={{ mb: 3 }}>
        <Tabs value={activeTab} onChange={handleTabChange} variant="scrollable">
          <Tab label="All Users" />
          <Tab label="Admins" />
          <Tab label="Moderators" />
          <Tab label="Premium Users" />
          <Tab label="Regular Users" />
        </Tabs>
      </Card>

      {/* Filters and Search */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{ startAdornment: <Search sx={{ mr: 1 }} /> }}
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select
                  value={filterStatus}
                  label="Status"
                  onChange={(e) => setFilterStatus(e.target.value)}
                >
                  <MenuItem value="all">All Status</MenuItem>
                  <MenuItem value="active">Active</MenuItem>
                  <MenuItem value="suspended">Suspended</MenuItem>
                  <MenuItem value="pending">Pending</MenuItem>
                  <MenuItem value="inactive">Inactive</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={5}>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Button variant="outlined" startIcon={<Refresh />} onClick={handleRefresh} disabled={refreshing}>
                  Refresh
                </Button>
                {selectedItems.length > 0 && (
                  <>
                    <Button variant="contained" color="warning" onClick={() => handleBulkAction('suspend')}>
                      Suspend
                    </Button>
                    <Button variant="contained" color="error" onClick={() => handleBulkAction('delete')}>
                      Delete
                    </Button>
                  </>
                )}
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card>
        <CardContent>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell padding="checkbox">
                    <input
                      type="checkbox"
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedItems(filteredUsers.map(user => user.id));
                        } else {
                          setSelectedItems([]);
                        }
                      }}
                    />
                  </TableCell>
                  <TableCell>User</TableCell>
                  <TableCell>Role</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Verification</TableCell>
                  <TableCell>Location</TableCell>
                  <TableCell>Joined</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredUsers.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell padding="checkbox">
                      <input
                        type="checkbox"
                        checked={selectedItems.includes(user.id)}
                        onChange={() => handleItemSelect(user.id)}
                      />
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Avatar>{user.name.charAt(0)}</Avatar>
                        <Box>
                          <Typography variant="body2" fontWeight="medium">
                            {user.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {user.email}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        {getRoleIcon(user.role)}
                        <Typography variant="body2" sx={{ textTransform: 'capitalize' }}>
                          {user.role.replace('_', ' ')}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={user.status}
                        color={getStatusColor(user.status)}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        {getVerificationIcon(user.verification_status)}
                        <Typography variant="body2" sx={{ textTransform: 'capitalize' }}>
                          {user.verification_status}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <LocationOn sx={{ fontSize: 16, color: 'text.secondary' }} />
                        <Typography variant="body2">
                          {user.location}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {user.joined_at}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <Tooltip title="View Profile">
                          <IconButton size="small" color="primary">
                            <Visibility />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Edit User">
                          <IconButton size="small" color="info">
                            <Edit />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="More Actions">
                          <IconButton size="small">
                            <MoreVert />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Add User Dialog */}
      <Dialog open={userDialog} onClose={() => setUserDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add New User</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            Create a new user account with specific roles and permissions.
          </Typography>
          {/* Add user form fields here */}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setUserDialog(false)}>Cancel</Button>
          <Button variant="contained">Create User</Button>
        </DialogActions>
      </Dialog>

      {/* Manage Roles Dialog */}
      <Dialog open={roleDialog} onClose={() => setRoleDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Manage User Roles</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            Configure user roles, permissions, and access levels.
          </Typography>
          {/* Role management interface here */}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setRoleDialog(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default UserManagementScreen;
