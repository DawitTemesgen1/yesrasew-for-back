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
  Add, Assessment, BarChart, PieChart, Timeline, TrendingUp,
  TrendingDown, FilterList, ExpandMore, Warning, Error, Info,
  DateRange, CalendarToday, Schedule, Analytics, DataUsage,
  People, AttachMoney, ShoppingCart, LocalOffer, Star,
  Speed, Memory, Battery, Wifi, Signal, Storage,
  Download, FileDownload, Print, Share, Email,
  Settings, MoreVert, Report, Dashboard, Insights
} from '@mui/icons-material';

const AdvancedAnalyticsScreen = ({ t, handleRefresh, refreshing, searchTerm, setSearchTerm, filterStatus, setFilterStatus }) => {
  const [selectedItems, setSelectedItems] = useState([]);
  const [activeTab, setActiveTab] = useState(0);
  const [reportDialog, setReportDialog] = useState(false);
  const [insightDialog, setInsightDialog] = useState(false);

  const analyticsMetrics = [
    {
      id: 1,
      category: 'user_engagement',
      metric: 'Daily Active Users',
      value: 12543,
      change: 12.5,
      trend: 'up',
      target: 15000,
      period: 'Last 30 days',
      status: 'good'
    },
    {
      id: 2,
      category: 'user_engagement',
      metric: 'Session Duration',
      value: '8m 45s',
      change: -5.2,
      trend: 'down',
      target: '10m 00s',
      period: 'Last 30 days',
      status: 'warning'
    },
    {
      id: 3,
      category: 'business',
      metric: 'Revenue Growth',
      value: '$45,678',
      change: 18.3,
      trend: 'up',
      target: '$50,000',
      period: 'Last 30 days',
      status: 'good'
    },
    {
      id: 4,
      category: 'business',
      metric: 'Conversion Rate',
      value: '3.2%',
      change: 0.8,
      trend: 'up',
      target: '4.0%',
      period: 'Last 30 days',
      status: 'good'
    },
    {
      id: 5,
      category: 'performance',
      metric: 'Page Load Time',
      value: '1.8s',
      change: -15.4,
      trend: 'down',
      target: '2.0s',
      period: 'Last 30 days',
      status: 'excellent'
    },
    {
      id: 6,
      category: 'performance',
      metric: 'Server Uptime',
      value: '99.9%',
      change: 0.1,
      trend: 'up',
      target: '99.5%',
      period: 'Last 30 days',
      status: 'excellent'
    }
  ];

  const userBehavior = [
    {
      id: 1,
      user_segment: 'New Users',
      total_users: 2345,
      avg_session_duration: '5m 30s',
      bounce_rate: 45.2,
      conversion_rate: 2.1,
      retention_rate: 12.5,
      revenue_per_user: '$12.50'
    },
    {
      id: 2,
      user_segment: 'Returning Users',
      total_users: 8765,
      avg_session_duration: '12m 15s',
      bounce_rate: 23.8,
      conversion_rate: 4.8,
      retention_rate: 78.9,
      revenue_per_user: '$45.30'
    },
    {
      id: 3,
      user_segment: 'Premium Users',
      total_users: 1234,
      avg_session_duration: '18m 45s',
      bounce_rate: 12.3,
      conversion_rate: 8.9,
      retention_rate: 95.2,
      revenue_per_user: '$125.00'
    },
    {
      id: 4,
      user_segment: 'Mobile Users',
      total_users: 5678,
      avg_session_duration: '6m 20s',
      bounce_rate: 38.7,
      conversion_rate: 2.8,
      retention_rate: 45.6,
      revenue_per_user: '$18.75'
    }
  ];

  const contentAnalytics = [
    {
      id: 1,
      content_type: 'Property Listings',
      total_items: 12345,
      views: 456789,
      engagement_rate: 15.2,
      shares: 5678,
      avg_time_on_page: '3m 45s',
      conversion_to_lead: 3.4
    },
    {
      id: 2,
      content_type: 'Blog Posts',
      total_items: 234,
      views: 123456,
      engagement_rate: 8.7,
      shares: 2345,
      avg_time_on_page: '4m 20s',
      conversion_to_lead: 1.2
    },
    {
      id: 3,
      content_type: 'User Profiles',
      total_items: 8765,
      views: 234567,
      engagement_rate: 23.4,
      shares: 1234,
      avg_time_on_page: '2m 15s',
      conversion_to_lead: 0
    },
    {
      id: 4,
      content_type: 'Help Articles',
      total_items: 456,
      views: 78901,
      engagement_rate: 12.1,
      shares: 567,
      avg_time_on_page: '5m 30s',
      conversion_to_lead: 0
    }
  ];

  const conversionFunnel = [
    {
      id: 1,
      stage: 'Visit',
      users: 100000,
      percentage: 100,
      dropoff_rate: 0,
      avg_time: '0m 00s'
    },
    {
      id: 2,
      stage: 'Browse',
      users: 75000,
      percentage: 75,
      dropoff_rate: 25,
      avg_time: '2m 30s'
    },
    {
      id: 3,
      stage: 'Search',
      users: 45000,
      percentage: 45,
      dropoff_rate: 40,
      avg_time: '5m 15s'
    },
    {
      id: 4,
      stage: 'View Details',
      users: 23000,
      percentage: 23,
      dropoff_rate: 48.9,
      avg_time: '8m 45s'
    },
    {
      id: 5,
      stage: 'Contact',
      users: 8900,
      percentage: 8.9,
      dropoff_rate: 61.3,
      avg_time: '12m 20s'
    },
    {
      id: 6,
      stage: 'Convert',
      users: 3200,
      percentage: 3.2,
      dropoff_rate: 64.0,
      avg_time: '15m 00s'
    }
  ];

  const revenueAnalytics = [
    {
      id: 1,
      revenue_stream: 'Premium Subscriptions',
      current_month: '$12,345',
      previous_month: '$10,234',
      growth: 20.6,
      yearly_total: '$145,678',
      forecast: '$15,000',
      contribution: 45.2
    },
    {
      id: 2,
      revenue_stream: 'Featured Listings',
      current_month: '$8,901',
      previous_month: '$7,890',
      growth: 12.8,
      yearly_total: '$98,765',
      forecast: '$9,500',
      contribution: 32.7
    },
    {
      id: 3,
      revenue_stream: 'Advertising',
      current_month: '$5,678',
      previous_month: '$4,567',
      growth: 24.3,
      yearly_total: '$67,890',
      forecast: '$6,000',
      contribution: 20.8
    },
    {
      id: 4,
      revenue_stream: 'Transaction Fees',
      current_month: '$2,345',
      previous_month: '$2,100',
      growth: 11.7,
      yearly_total: '$28,901',
      forecast: '$2,500',
      contribution: 8.6
    }
  ];

  const aiInsights = [
    {
      id: 1,
      type: 'opportunity',
      title: 'Mobile User Engagement Drop',
      description: 'Mobile user session duration decreased by 15% this week. Consider optimizing mobile experience.',
      impact: 'high',
      confidence: 0.89,
      category: 'user_behavior',
      recommended_actions: ['Review mobile UI', 'Optimize page speed', 'Test new features'],
      created_at: '2024-01-15 10:30:00'
    },
    {
      id: 2,
      type: 'warning',
      title: 'Premium Conversion Rate Plateau',
      description: 'Premium subscription conversion rate has stabilized at 3.2%. Consider new pricing tiers.',
      impact: 'medium',
      confidence: 0.76,
      category: 'revenue',
      recommended_actions: ['A/B test pricing', 'Add premium features', 'Review competitor pricing'],
      created_at: '2024-01-14 15:45:00'
    },
    {
      id: 3,
      type: 'success',
      title: 'Content Engagement Surge',
      description: 'Blog post engagement increased by 45% after implementing video content.',
      impact: 'medium',
      confidence: 0.92,
      category: 'content',
      recommended_actions: ['Scale video content', 'Promote top performers', 'Create video series'],
      created_at: '2024-01-13 09:20:00'
    }
  ];

  const filteredMetrics = analyticsMetrics.filter(metric => {
    const matchesSearch = metric.metric.toLowerCase().includes((searchTerm || '').toLowerCase()) ||
      metric.category.toLowerCase().includes((searchTerm || '').toLowerCase());
    const matchesFilter = filterStatus === 'all' || metric.status === filterStatus;
    const matchesTab = activeTab === 0 ||
      (activeTab === 1 && metric.category === 'user_engagement') ||
      (activeTab === 2 && metric.category === 'business') ||
      (activeTab === 3 && metric.category === 'performance');
    return matchesSearch && matchesFilter && matchesTab;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'excellent': return 'success';
      case 'good': return 'success';
      case 'warning': return 'warning';
      case 'critical': return 'error';
      default: return 'default';
    }
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up': return <TrendingUp sx={{ fontSize: 20, color: 'success.main' }} />;
      case 'down': return <TrendingDown sx={{ fontSize: 20, color: 'error.main' }} />;
      default: return <Timeline sx={{ fontSize: 20 }} />;
    }
  };

  const getInsightIcon = (type) => {
    switch (type) {
      case 'opportunity': return <TrendingUp sx={{ fontSize: 20, color: 'success.main' }} />;
      case 'warning': return <Warning sx={{ fontSize: 20, color: 'warning.main' }} />;
      case 'success': return <CheckCircle sx={{ fontSize: 20, color: 'success.main' }} />;
      default: return <Info sx={{ fontSize: 20 }} />;
    }
  };

  const handleItemSelect = (metricId) => {
    setSelectedItems(prev =>
      prev.includes(metricId)
        ? prev.filter(id => id !== metricId)
        : [...prev, metricId]
    );
  };

  const handleBulkAction = (action) => {
    console.log(`Bulk action: ${action} on metrics:`, selectedItems);
  };

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const handleExportReport = (format) => {
    console.log(`Export report in ${format} format`);
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" fontWeight="bold">
          Advanced Analytics
        </Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button variant="outlined" startIcon={<Insights />} onClick={() => setInsightDialog(true)}>
            AI Insights
          </Button>
          <Button variant="contained" startIcon={<Report />} onClick={() => setReportDialog(true)}>
            Generate Report
          </Button>
        </Box>
      </Box>

      {/* AI Insights Alert */}
      {aiInsights.filter(insight => insight.impact === 'high').length > 0 && (
        <Alert severity="warning" sx={{ mb: 3 }}>
          <Typography variant="body2">
            <strong>{aiInsights.filter(insight => insight.impact === 'high').length} high-impact insights</strong> require attention.
          </Typography>
        </Alert>
      )}

      {/* Key Metrics Overview */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Key Performance Metrics
          </Typography>
          <Grid container spacing={2}>
            {analyticsMetrics.slice(0, 6).map((metric) => (
              <Grid item xs={12} sm={6} md={2} key={metric.id}>
                <Paper variant="outlined" sx={{ p: 2, textAlign: 'center' }}>
                  <Typography variant="h6" fontWeight="bold">
                    {metric.value}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {metric.metric}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mt: 1 }}>
                    {getTrendIcon(metric.trend)}
                    <Typography variant="caption" sx={{ ml: 0.5 }}>
                      {metric.change > 0 ? '+' : ''}{metric.change}%
                    </Typography>
                  </Box>
                  <Chip
                    label={metric.status}
                    color={getStatusColor(metric.status)}
                    size="small"
                    sx={{ mt: 1 }}
                  />
                </Paper>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>

      {/* Tabs for Categories */}
      <Card sx={{ mb: 3 }}>
        <Tabs value={activeTab} onChange={handleTabChange} variant="scrollable">
          <Tab label="All Metrics" />
          <Tab label="User Engagement" />
          <Tab label="Business" />
          <Tab label="Performance" />
        </Tabs>
      </Card>

      {/* Filters and Search */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                placeholder="Search metrics..."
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
                  <MenuItem value="excellent">Excellent</MenuItem>
                  <MenuItem value="good">Good</MenuItem>
                  <MenuItem value="warning">Warning</MenuItem>
                  <MenuItem value="critical">Critical</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={5}>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Button variant="outlined" startIcon={<Refresh />} onClick={handleRefresh} disabled={refreshing}>
                  Refresh
                </Button>
                <Button variant="contained" color="success" onClick={() => handleExportReport('pdf')}>
                  <FileDownload sx={{ mr: 1 }} />PDF
                </Button>
                <Button variant="contained" color="info" onClick={() => handleExportReport('excel')}>
                  <FileDownload sx={{ mr: 1 }} />Excel
                </Button>
                {selectedItems.length > 0 && (
                  <Button variant="contained" color="warning" onClick={() => handleBulkAction('export')}>
                    Export Selected
                  </Button>
                )}
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Detailed Metrics Table */}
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
                          setSelectedItems(filteredMetrics.map(metric => metric.id));
                        } else {
                          setSelectedItems([]);
                        }
                      }}
                    />
                  </TableCell>
                  <TableCell>Metric</TableCell>
                  <TableCell>Category</TableCell>
                  <TableCell>Current Value</TableCell>
                  <TableCell>Change</TableCell>
                  <TableCell>Target</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Period</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredMetrics.map((metric) => (
                  <TableRow key={metric.id}>
                    <TableCell padding="checkbox">
                      <input
                        type="checkbox"
                        checked={selectedItems.includes(metric.id)}
                        onChange={() => handleItemSelect(metric.id)}
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" fontWeight="medium">
                        {metric.metric}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={metric.category.replace('_', ' ')}
                        size="small"
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" fontWeight="bold">
                        {metric.value}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        {getTrendIcon(metric.trend)}
                        <Typography variant="body2">
                          {metric.change > 0 ? '+' : ''}{metric.change}%
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {metric.target}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={metric.status}
                        color={getStatusColor(metric.status)}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {metric.period}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <Tooltip title="View Details">
                          <IconButton size="small" color="primary">
                            <Visibility />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Export">
                          <IconButton size="small" color="info">
                            <Download />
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

      {/* User Behavior Analytics */}
      <Card sx={{ mt: 3 }}>
        <CardContent>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            User Behavior Analytics
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>User Segment</TableCell>
                  <TableCell>Total Users</TableCell>
                  <TableCell>Avg Session</TableCell>
                  <TableCell>Bounce Rate</TableCell>
                  <TableCell>Conversion Rate</TableCell>
                  <TableCell>Retention Rate</TableCell>
                  <TableCell>Revenue/User</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {userBehavior.map((segment) => (
                  <TableRow key={segment.id}>
                    <TableCell>
                      <Typography variant="body2" fontWeight="medium">
                        {segment.user_segment}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {segment.total_users.toLocaleString()}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {segment.avg_session_duration}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {segment.bounce_rate}%
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {segment.conversion_rate}%
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {segment.retention_rate}%
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {segment.revenue_per_user}
                      </Typography>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Conversion Funnel */}
      <Card sx={{ mt: 3 }}>
        <CardContent>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Conversion Funnel Analysis
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
            {conversionFunnel.map((stage, index) => (
              <Box key={stage.id} sx={{ textAlign: 'center', flex: 1 }}>
                <Paper
                  variant="outlined"
                  sx={{
                    p: 2,
                    backgroundColor: '#f5f5f5',
                    position: 'relative',
                    mx: index > 0 ? -1 : 0
                  }}
                >
                  <Typography variant="h6" fontWeight="bold">
                    {stage.users.toLocaleString()}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {stage.stage}
                  </Typography>
                  <Typography variant="body2" color="primary">
                    {stage.percentage}%
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {stage.dropoff_rate > 0 && `-${stage.dropoff_rate}%`}
                  </Typography>
                </Paper>
              </Box>
            ))}
          </Box>
        </CardContent>
      </Card>

      {/* Revenue Analytics */}
      <Card sx={{ mt: 3 }}>
        <CardContent>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Revenue Analytics
          </Typography>
          <Grid container spacing={2}>
            {revenueAnalytics.map((revenue) => (
              <Grid item xs={12} md={3} key={revenue.id}>
                <Paper variant="outlined" sx={{ p: 2 }}>
                  <Typography variant="h6" fontWeight="bold">
                    {revenue.current_month}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {revenue.revenue_stream}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                    <TrendingUp sx={{ fontSize: 16, color: 'success.main', mr: 0.5 }} />
                    <Typography variant="body2" color="success.main">
                      +{revenue.growth}%
                    </Typography>
                  </Box>
                  <Typography variant="caption" color="text.secondary">
                    {revenue.contribution}% of total
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>

      {/* AI Insights Section */}
      <Card sx={{ mt: 3 }}>
        <CardContent>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            AI-Powered Insights
          </Typography>
          <List>
            {aiInsights.map((insight) => (
              <ListItem key={insight.id} divider>
                <ListItemIcon>
                  {getInsightIcon(insight.type)}
                </ListItemIcon>
                <ListItemText
                  primary={insight.title}
                  secondary={`${insight.description} • Confidence: ${(insight.confidence * 100).toFixed(0)}%`}
                />
                <ListItemSecondaryAction>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Chip
                      label={insight.impact}
                      color={insight.impact === 'high' ? 'error' : insight.impact === 'medium' ? 'warning' : 'success'}
                      size="small"
                    />
                    <Tooltip title="View Actions">
                      <IconButton size="small" color="primary">
                        <Visibility />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </ListItemSecondaryAction>
              </ListItem>
            ))}
          </List>
        </CardContent>
      </Card>

      {/* Generate Report Dialog */}
      <Dialog open={reportDialog} onClose={() => setReportDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Generate Analytics Report</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            Create a comprehensive analytics report with custom metrics and insights.
          </Typography>
          {/* Report generation form fields here */}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setReportDialog(false)}>Cancel</Button>
          <Button variant="contained">Generate Report</Button>
        </DialogActions>
      </Dialog>

      {/* AI Insights Dialog */}
      <Dialog open={insightDialog} onClose={() => setInsightDialog(false)} maxWidth="lg" fullWidth>
        <DialogTitle>AI-Powered Insights</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            Advanced AI-driven insights and recommendations for platform optimization.
          </Typography>
          {/* AI insights details here */}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setInsightDialog(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AdvancedAnalyticsScreen;
