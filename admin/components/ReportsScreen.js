import React, { useState } from 'react';
import {
  Box, Grid, Card, CardContent, Typography, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, Button, Chip,
  TextField, FormControl, InputLabel, Select, MenuItem, IconButton,
  Switch, FormControlLabel, Dialog, DialogTitle, DialogContent,
  DialogActions, Avatar, Badge, Tabs, Tab, Divider, List, ListItem,
  ListItemText, ListItemIcon, ListItemSecondaryAction, Alert,
  LinearProgress, Paper, Stack, Tooltip, Accordion, AccordionSummary,
  AccordionDetails, DatePicker, LoadingButton
} from '@mui/material';
import {
  Search, Refresh, Visibility, Edit, Delete, CheckCircle, Cancel,
  Add, Assessment, BarChart, PieChart, Timeline, TrendingUp,
  Download, FileDownload, Print, Share, Email, Schedule,
  FilterList, DateRange, CalendarToday, ExpandMore,
  Description, Summarize, Analytics, Report, DataUsage,
  People, AttachMoney, ShoppingCart, LocalOffer, Star,
  Warning, Info, Error, CheckCircleOutline, ArrowUpward,
  ArrowDownward, Remove, MoreVert, Settings, PlayArrow
} from '@mui/icons-material';

const ReportsScreen = ({ t, handleRefresh, refreshing, searchTerm, setSearchTerm, filterStatus, setFilterStatus }) => {
  const [selectedItems, setSelectedItems] = useState([]);
  const [activeTab, setActiveTab] = useState(0);
  const [reportDialog, setReportDialog] = useState(false);
  const [scheduleDialog, setScheduleDialog] = useState(false);

  const predefinedReports = [
    {
      id: 1,
      name: 'Monthly Performance Report',
      type: 'performance',
      category: 'business',
      description: 'Comprehensive overview of platform performance metrics',
      frequency: 'monthly',
      last_generated: '2024-01-15',
      next_scheduled: '2024-02-15',
      format: 'pdf',
      size_kb: 1250,
      status: 'active',
      recipients: ['admin@yesrasew.com', 'manager@yesrasew.com'],
      metrics: ['user_growth', 'revenue', 'engagement', 'listings']
    },
    {
      id: 2,
      name: 'User Activity Analysis',
      type: 'analytics',
      category: 'users',
      description: 'Detailed user behavior and engagement patterns',
      frequency: 'weekly',
      last_generated: '2024-01-14',
      next_scheduled: '2024-01-21',
      format: 'excel',
      size_kb: 890,
      status: 'active',
      recipients: ['analytics@yesrasew.com'],
      metrics: ['daily_active_users', 'session_duration', 'page_views', 'conversion_rate']
    },
    {
      id: 3,
      name: 'Financial Summary',
      type: 'financial',
      category: 'business',
      description: 'Revenue, expenses, and financial performance indicators',
      frequency: 'monthly',
      last_generated: '2024-01-10',
      next_scheduled: '2024-02-10',
      format: 'pdf',
      size_kb: 450,
      status: 'active',
      recipients: ['finance@yesrasew.com', 'ceo@yesrasew.com'],
      metrics: ['revenue', 'costs', 'profit_margin', 'growth_rate']
    },
    {
      id: 4,
      name: 'Content Moderation Report',
      type: 'moderation',
      category: 'safety',
      description: 'Content moderation activities and policy violations',
      frequency: 'daily',
      last_generated: '2024-01-15',
      next_scheduled: '2024-01-16',
      format: 'csv',
      size_kb: 234,
      status: 'active',
      recipients: ['moderation@yesrasew.com'],
      metrics: ['reports_processed', 'actions_taken', 'response_time', 'escalations']
    },
    {
      id: 5,
      name: 'System Health Check',
      type: 'technical',
      category: 'infrastructure',
      description: 'System performance, uptime, and resource utilization',
      frequency: 'daily',
      last_generated: '2024-01-15',
      next_scheduled: '2024-01-16',
      format: 'json',
      size_kb: 567,
      status: 'active',
      recipients: ['devops@yesrasew.com'],
      metrics: ['uptime', 'response_time', 'error_rate', 'resource_usage']
    }
  ];

  const customReports = [
    {
      id: 1,
      name: 'Q4 2023 Sales Analysis',
      type: 'custom',
      category: 'business',
      description: 'Custom sales analysis for Q4 2023',
      created_by: 'john.doe',
      created_at: '2024-01-05',
      last_modified: '2024-01-12',
      format: 'excel',
      size_kb: 2340,
      status: 'completed',
      parameters: {
        date_range: '2023-10-01 to 2023-12-31',
        categories: ['homes', 'cars', 'jobs'],
        include_charts: true
      }
    },
    {
      id: 2,
      name: 'User Retention Study',
      type: 'custom',
      category: 'users',
      description: 'Analysis of user retention and churn patterns',
      created_by: 'sarah.wilson',
      created_at: '2024-01-08',
      last_modified: '2024-01-14',
      format: 'pdf',
      size_kb: 1876,
      status: 'in_progress',
      parameters: {
        cohort_analysis: true,
        date_range: '2023-01-01 to 2023-12-31',
        user_segments: ['new', 'returning', 'premium']
      }
    }
  ];

  const scheduledReports = [
    {
      id: 1,
      report_name: 'Monthly Performance Report',
      schedule: 'cron',
      schedule_expression: '0 9 15 * *',
      next_run: '2024-02-15 09:00',
      last_run: '2024-01-15 09:00',
      status: 'active',
      enabled: true,
      recipients: ['admin@yesrasew.com', 'manager@yesrasew.com'],
      delivery_method: 'email'
    },
    {
      id: 2,
      report_name: 'Daily System Health',
      schedule: 'cron',
      schedule_expression: '0 8 * * *',
      next_run: '2024-01-16 08:00',
      last_run: '2024-01-15 08:00',
      status: 'active',
      enabled: true,
      recipients: ['devops@yesrasew.com'],
      delivery_method: 'email'
    },
    {
      id: 3,
      report_name: 'Weekly User Analytics',
      schedule: 'cron',
      schedule_expression: '0 10 * * 1',
      next_run: '2024-01-22 10:00',
      last_run: '2024-01-15 10:00',
      status: 'paused',
      enabled: false,
      recipients: ['analytics@yesrasew.com'],
      delivery_method: 'email'
    }
  ];

  const reportTemplates = [
    {
      id: 1,
      name: 'Business Performance Dashboard',
      description: 'Comprehensive business metrics and KPIs',
      category: 'business',
      metrics: ['revenue', 'users', 'engagement', 'conversion'],
      visualizations: ['line_chart', 'bar_chart', 'pie_chart'],
      usage_count: 45
    },
    {
      id: 2,
      name: 'User Behavior Analysis',
      description: 'User activity and engagement patterns',
      category: 'users',
      metrics: ['active_users', 'session_duration', 'page_views', 'retention'],
      visualizations: ['heatmap', 'funnel_chart', 'cohort_analysis'],
      usage_count: 32
    },
    {
      id: 3,
      name: 'Financial Summary',
      description: 'Revenue, costs, and profitability metrics',
      category: 'financial',
      metrics: ['revenue', 'expenses', 'profit', 'growth_rate'],
    }
  ];

  const filteredReports = predefinedReports.filter(report => {
    const matchesSearch = report.name.toLowerCase().includes((searchTerm || '').toLowerCase()) ||
      report.description.toLowerCase().includes((searchTerm || '').toLowerCase());
    const matchesFilter = filterStatus === 'all' || report.status === filterStatus;
    const matchesTab = activeTab === 0 ||
      (activeTab === 1 && report.category === 'business') ||
      (activeTab === 2 && report.category === 'users') ||
      (activeTab === 3 && report.category === 'technical') ||
      (activeTab === 4 && report.category === 'safety');
    return matchesSearch && matchesFilter && matchesTab;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'success';
      case 'completed': return 'success';
      case 'in_progress': return 'warning';
      case 'paused': return 'warning';
      case 'failed': return 'error';
      case 'disabled': return 'default';
      default: return 'default';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'performance': return <TrendingUp sx={{ fontSize: 20 }} />;
      case 'analytics': return <Analytics sx={{ fontSize: 20 }} />;
      case 'financial': return <AttachMoney sx={{ fontSize: 20 }} />;
      case 'moderation': return <Warning sx={{ fontSize: 20 }} />;
      case 'technical': return <DataUsage sx={{ fontSize: 20 }} />;
      case 'custom': return <Description sx={{ fontSize: 20 }} />;
      default: return <Assessment sx={{ fontSize: 20 }} />;
    }
  };

  const getFrequencyIcon = (frequency) => {
    switch (frequency) {
      case 'daily': return <CalendarToday sx={{ fontSize: 20 }} />;
      case 'weekly': return <DateRange sx={{ fontSize: 20 }} />;
      case 'monthly': return <CalendarToday sx={{ fontSize: 20 }} />;
      default: return <Schedule sx={{ fontSize: 20 }} />;
    }
  };

  const handleItemSelect = (reportId) => {
    setSelectedItems(prev =>
      prev.includes(reportId)
        ? prev.filter(id => id !== reportId)
        : [...prev, reportId]
    );
  };

  const handleBulkAction = (action) => {
    console.log(`Bulk action: ${action} on reports:`, selectedItems);
  };

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const handleGenerateReport = (reportId) => {
    console.log(`Generate report: ${reportId}`);
  };

  const handleDownloadReport = (reportId) => {
    console.log(`Download report: ${reportId}`);
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" fontWeight="bold">
          Reports & Analytics
        </Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button variant="outlined" startIcon={<Schedule />} onClick={() => setScheduleDialog(true)}>
            Manage Schedules
          </Button>
          <Button variant="contained" startIcon={<Add />} onClick={() => setReportDialog(true)}>
            Create Report
          </Button>
        </Box>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Assessment sx={{ fontSize: 40, color: '#2196F3', mb: 1 }} />
              <Typography variant="h5" fontWeight="bold">7</Typography>
              <Typography variant="body2" color="text.secondary">Active Reports</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <FileDownload sx={{ fontSize: 40, color: '#4CAF50', mb: 1 }} />
              <Typography variant="h5" fontWeight="bold">156</Typography>
              <Typography variant="body2" color="text.secondary">Reports Generated</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Schedule sx={{ fontSize: 40, color: '#FF9800', mb: 1 }} />
              <Typography variant="h5" fontWeight="bold">3</Typography>
              <Typography variant="body2" color="text.secondary">Scheduled Reports</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Description sx={{ fontSize: 40, color: '#9C27B0', mb: 1 }} />
              <Typography variant="h5" fontWeight="bold">3</Typography>
              <Typography variant="body2" color="text.secondary">Report Templates</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Tabs for Report Categories */}
      <Card sx={{ mb: 3 }}>
        <Tabs value={activeTab} onChange={handleTabChange} variant="scrollable">
          <Tab label="All Reports" />
          <Tab label="Business" />
          <Tab label="Users" />
          <Tab label="Technical" />
          <Tab label="Safety" />
        </Tabs>
      </Card>

      {/* Filters and Search */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                placeholder="Search reports..."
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
                  <MenuItem value="completed">Completed</MenuItem>
                  <MenuItem value="in_progress">In Progress</MenuItem>
                  <MenuItem value="failed">Failed</MenuItem>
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
                    <Button variant="contained" color="success" onClick={() => handleBulkAction('generate')}>
                      Generate Selected
                    </Button>
                    <Button variant="contained" color="info" onClick={() => handleBulkAction('download')}>
                      Download Selected
                    </Button>
                  </>
                )}
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Reports Table */}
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
                          setSelectedItems(filteredReports.map(report => report.id));
                        } else {
                          setSelectedItems([]);
                        }
                      }}
                    />
                  </TableCell>
                  <TableCell>Report Name</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Frequency</TableCell>
                  <TableCell>Last Generated</TableCell>
                  <TableCell>Next Scheduled</TableCell>
                  <TableCell>Format</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredReports.map((report) => (
                  <TableRow key={report.id}>
                    <TableCell padding="checkbox">
                      <input
                        type="checkbox"
                        checked={selectedItems.includes(report.id)}
                        onChange={() => handleItemSelect(report.id)}
                      />
                    </TableCell>
                    <TableCell>
                      <Box>
                        <Typography variant="body2" fontWeight="medium">
                          {report.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {report.description}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        {getTypeIcon(report.type)}
                        <Typography variant="body2" sx={{ textTransform: 'capitalize' }}>
                          {report.type}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        {getFrequencyIcon(report.frequency)}
                        <Typography variant="body2" sx={{ textTransform: 'capitalize' }}>
                          {report.frequency}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>{report.last_generated}</TableCell>
                    <TableCell>{report.next_scheduled}</TableCell>
                    <TableCell>
                      <Chip
                        label={report.format.toUpperCase()}
                        color="primary"
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={report.status}
                        color={getStatusColor(report.status)}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <Tooltip title="Generate Now">
                          <IconButton size="small" color="success" onClick={() => handleGenerateReport(report.id)}>
                            <PlayArrow />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Download">
                          <IconButton size="small" color="info" onClick={() => handleDownloadReport(report.id)}>
                            <Download />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="View Details">
                          <IconButton size="small" color="primary">
                            <Visibility />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Edit">
                          <IconButton size="small" color="warning">
                            <Edit />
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

      {/* Custom Reports Section */}
      <Card sx={{ mt: 3 }}>
        <CardContent>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Custom Reports
          </Typography>
          <List>
            {customReports.map((report) => (
              <ListItem key={report.id} divider>
                <ListItemIcon>
                  {getTypeIcon(report.type)}
                </ListItemIcon>
                <ListItemText
                  primary={report.name}
                  secondary={`Created by ${report.created_by} • ${report.created_at} • ${report.description}`}
                />
                <ListItemSecondaryAction>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Chip
                      label={report.status.replace('_', ' ')}
                      color={getStatusColor(report.status)}
                      size="small"
                    />
                    <Tooltip title="Download">
                      <IconButton size="small" color="info">
                        <Download />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </ListItemSecondaryAction>
              </ListItem>
            ))}
          </List>
        </CardContent>
      </Card>

      {/* Scheduled Reports Section */}
      <Card sx={{ mt: 3 }}>
        <CardContent>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Scheduled Reports
          </Typography>
          <List>
            {scheduledReports.map((schedule) => (
              <ListItem key={schedule.id} divider>
                <ListItemIcon>
                  <Schedule />
                </ListItemIcon>
                <ListItemText
                  primary={schedule.report_name}
                  secondary={`Next: ${schedule.next_run} • Last: ${schedule.last_run} • ${schedule.delivery_method}`}
                />
                <ListItemSecondaryAction>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Chip
                      label={schedule.status}
                      color={getStatusColor(schedule.status)}
                      size="small"
                    />
                    <Switch
                      checked={schedule.enabled}
                      size="small"
                    />
                  </Box>
                </ListItemSecondaryAction>
              </ListItem>
            ))}
          </List>
        </CardContent>
      </Card>

      {/* Report Templates Section */}
      <Card sx={{ mt: 3 }}>
        <CardContent>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Report Templates
          </Typography>
          <Grid container spacing={2}>
            {reportTemplates.map((template) => (
              <Grid item xs={12} md={4} key={template.id}>
                <Paper variant="outlined" sx={{ p: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <Assessment sx={{ mr: 1, color: '#2196F3' }} />
                    <Typography variant="h6" fontWeight="bold">
                      {template.name}
                    </Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    {template.description}
                  </Typography>
                  <Box sx={{ mb: 1 }}>
                    <Typography variant="caption" color="text.secondary">
                      {template.metrics.length} metrics • {template.visualizations.length} visualizations
                    </Typography>
                  </Box>
                  <Typography variant="caption" color="text.secondary">
                    Used {template.usage_count} times
                  </Typography>
                  <Box sx={{ mt: 1 }}>
                    <Button variant="outlined" size="small" fullWidth>
                      Use Template
                    </Button>
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>

      {/* Create Report Dialog */}
      <Dialog open={reportDialog} onClose={() => setReportDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Create New Report</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            Create a custom report with specific metrics and visualizations.
          </Typography>
          {/* Create report form fields here */}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setReportDialog(false)}>Cancel</Button>
          <Button variant="contained">Create Report</Button>
        </DialogActions>
      </Dialog>

      {/* Manage Schedules Dialog */}
      <Dialog open={scheduleDialog} onClose={() => setScheduleDialog(false)} maxWidth="lg" fullWidth>
        <DialogTitle>Manage Report Schedules</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            Configure automated report generation and delivery schedules.
          </Typography>
          {/* Schedule management here */}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setScheduleDialog(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ReportsScreen;
