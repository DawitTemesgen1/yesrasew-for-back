import React, { useState } from 'react';
import {
  Box, Grid, Card, CardContent, Typography, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, Button, Chip,
  LinearProgress, Avatar, IconButton
} from '@mui/material';
import {
  TrendingUp, People, Assignment, DirectionsCar, Work, Home,
  Visibility, Edit, Delete, CheckCircle, Cancel, Search,
  Refresh, Add, Analytics, Settings, AttachMoney, Notifications
} from '@mui/icons-material';

const AdminHomepage = ({ t, handleRefresh, refreshing, stats, listings, users, tenders }) => {
  const recentActivity = [
    { 
      id: 1, 
      action: 'New tender posted', 
      user: 'John Doe', 
      details: 'Government Construction Project',
      timestamp: '2 hours ago', 
      status: 'success',
      avatar: 'JD'
    },
    { 
      id: 2, 
      action: 'Home listing approved', 
      user: 'Admin', 
      details: 'Modern Apartment in Bole',
      timestamp: '3 hours ago', 
      status: 'success',
      avatar: 'AD'
    },
    { 
      id: 3, 
      action: 'Car listing rejected', 
      user: 'Admin', 
      details: 'Toyota Corolla 2018',
      timestamp: '5 hours ago', 
      status: 'warning',
      avatar: 'AD'
    },
    { 
      id: 4, 
      action: 'New user registered', 
      user: 'Jane Smith', 
      details: 'jane.smith@email.com',
      timestamp: '6 hours ago', 
      status: 'success',
      avatar: 'JS'
    },
    { 
      id: 5, 
      action: 'Job posting updated', 
      user: 'Mike Johnson', 
      details: 'Senior Software Developer',
      timestamp: '8 hours ago', 
      status: 'info',
      avatar: 'MJ'
    }
  ];

  const quickStats = [
    { 
      title: 'Total Listings', 
      value: stats.totalListings || 150, 
      icon: <Assignment />, 
      color: '#2196F3',
      change: '+12%',
      changeType: 'increase'
    },
    { 
      title: 'Active Users', 
      value: stats.activeUsers || 320, 
      icon: <People />, 
      color: '#4CAF50',
      change: '+8%',
      changeType: 'increase'
    },
    { 
      title: 'Revenue', 
      value: `ETB ${(stats.revenue || 25000).toLocaleString()}`, 
      icon: <AttachMoney />, 
      color: '#FF9800',
      change: '+15%',
      changeType: 'increase'
    },
    { 
      title: 'Pending Reviews', 
      value: stats.pendingReview || 23, 
      icon: <Notifications />, 
      color: '#9C27B0',
      change: '-5%',
      changeType: 'decrease'
    }
  ];

  const categoryStats = [
    { name: 'Homes', icon: <Home />, count: listings?.filter(l => l.category === 'home').length || 45, color: '#2196F3' },
    { name: 'Cars', icon: <DirectionsCar />, count: listings?.filter(l => l.category === 'car').length || 32, color: '#4CAF50' },
    { name: 'Jobs', icon: <Work />, count: listings?.filter(l => l.category === 'job').length || 67, color: '#FF9800' },
    { name: 'Tenders', icon: <Assignment />, count: tenders?.length || 23, color: '#9C27B0' }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'success': return 'success';
      case 'warning': return 'warning';
      case 'error': return 'error';
      case 'info': return 'info';
      default: return 'default';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'success': return <CheckCircle sx={{ fontSize: 16 }} />;
      case 'warning': return <Cancel sx={{ fontSize: 16 }} />;
      case 'error': return <Delete sx={{ fontSize: 16 }} />;
      case 'info': return <Search sx={{ fontSize: 16 }} />;
      default: return null;
    }
  };

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h3" fontWeight="bold" gutterBottom>
            Admin Dashboard
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Welcome back! Here's what's happening with your platform today.
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button variant="outlined" startIcon={<Refresh />} onClick={handleRefresh} disabled={refreshing}>
            Refresh
          </Button>
          <Button variant="contained" startIcon={<Add />}>
            Quick Actions
          </Button>
        </Box>
      </Box>

      {/* Quick Stats */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {quickStats.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card>
              <CardContent sx={{ pb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Box sx={{ color: stat.color, mr: 2 }}>
                    {stat.icon}
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="h4" fontWeight="bold">
                      {stat.value}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {stat.title}
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Typography 
                    variant="body2" 
                    color={stat.changeType === 'increase' ? 'success.main' : 'error.main'}
                    sx={{ mr: 1 }}
                  >
                    {stat.change}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    from last month
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Category Overview and Recent Activity */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Category Overview */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Category Overview
              </Typography>
              <Grid container spacing={2}>
                {categoryStats.map((category, index) => (
                  <Grid item xs={12} sm={6} md={3} key={index}>
                    <Card variant="outlined">
                      <CardContent sx={{ textAlign: 'center', py: 2 }}>
                        <Box sx={{ color: category.color, mb: 1 }}>
                          {category.icon}
                        </Box>
                        <Typography variant="h5" fontWeight="bold">
                          {category.count}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {category.name}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Recent Activity */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Recent Activity
              </Typography>
              <Box sx={{ maxHeight: 300, overflowY: 'auto' }}>
                {recentActivity.map((activity) => (
                  <Box key={activity.id} sx={{ mb: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                      <Avatar sx={{ width: 32, height: 32, mr: 2, fontSize: 14 }}>
                        {activity.avatar}
                      </Avatar>
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="body2" fontWeight="medium">
                          {activity.action}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {activity.details}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', mt: 0.5 }}>
                          <Chip
                            icon={getStatusIcon(activity.status)}
                            label={activity.timestamp}
                            color={getStatusColor(activity.status)}
                            size="small"
                            variant="outlined"
                          />
                        </Box>
                      </Box>
                    </Box>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Performance Metrics */}
      <Grid container spacing={3}>
        {/* Platform Performance */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Platform Performance
              </Typography>
              <Box sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Server Uptime</Typography>
                  <Typography variant="body2" fontWeight="medium">99.9%</Typography>
                </Box>
                <LinearProgress variant="determinate" value={99.9} sx={{ height: 8, borderRadius: 4 }} />
              </Box>
              <Box sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">API Response Time</Typography>
                  <Typography variant="body2" fontWeight="medium">120ms</Typography>
                </Box>
                <LinearProgress variant="determinate" value={85} sx={{ height: 8, borderRadius: 4 }} />
              </Box>
              <Box sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Database Performance</Typography>
                  <Typography variant="body2" fontWeight="medium">92%</Typography>
                </Box>
                <LinearProgress variant="determinate" value={92} sx={{ height: 8, borderRadius: 4 }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Quick Actions */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Quick Actions
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <Button variant="outlined" fullWidth startIcon={<Assignment />} sx={{ justifyContent: 'flex-start' }}>
                    Manage Tenders
                  </Button>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Button variant="outlined" fullWidth startIcon={<Home />} sx={{ justifyContent: 'flex-start' }}>
                    Manage Homes
                  </Button>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Button variant="outlined" fullWidth startIcon={<DirectionsCar />} sx={{ justifyContent: 'flex-start' }}>
                    Manage Cars
                  </Button>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Button variant="outlined" fullWidth startIcon={<Work />} sx={{ justifyContent: 'flex-start' }}>
                    Manage Jobs
                  </Button>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Button variant="outlined" fullWidth startIcon={<People />} sx={{ justifyContent: 'flex-start' }}>
                    User Management
                  </Button>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Button variant="outlined" fullWidth startIcon={<Settings />} sx={{ justifyContent: 'flex-start' }}>
                    System Settings
                  </Button>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AdminHomepage;
