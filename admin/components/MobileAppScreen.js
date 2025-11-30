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
  Add, Smartphone, Android, Apple, Download, Upload, Settings,
  Build, Launch, Update, BugReport, Assessment, Analytics,
  Speed, Memory, Battery, Wifi, Signal, Storage, ExpandMore,
  Code, Api, Security, Notifications, Place, Camera,
  Mic, Contacts, Sms, Phone, Email, Web, Star
} from '@mui/icons-material';

const MobileAppScreen = ({ t, handleRefresh, refreshing, searchTerm, setSearchTerm, filterStatus, setFilterStatus }) => {
  const [selectedItems, setSelectedItems] = useState([]);
  const [activeTab, setActiveTab] = useState(0);
  const [buildDialog, setBuildDialog] = useState(false);
  const [versionDialog, setVersionDialog] = useState(false);

  const appVersions = [
    {
      id: 1,
      platform: 'android',
      version: '2.1.0',
      build_number: '210',
      status: 'published',
      release_date: '2024-01-15',
      download_count: 15420,
      rating: 4.6,
      size_mb: 45.2,
      min_os_version: 'Android 7.0',
      features: ['Push notifications', 'Offline mode', 'Dark theme'],
      bug_fixes: 12,
      improvements: 8
    },
    {
      id: 2,
      platform: 'ios',
      version: '2.1.0',
      build_number: '210',
      status: 'published',
      release_date: '2024-01-14',
      download_count: 12890,
      rating: 4.7,
      size_mb: 52.8,
      min_os_version: 'iOS 14.0',
      features: ['Face ID support', 'Widget support', 'Apple Watch'],
      bug_fixes: 12,
      improvements: 8
    },
    {
      id: 3,
      platform: 'android',
      version: '2.0.5',
      build_number: '205',
      status: 'deprecated',
      release_date: '2023-12-01',
      download_count: 8234,
      rating: 4.4,
      size_mb: 44.1,
      min_os_version: 'Android 7.0',
      features: ['Basic functionality'],
      bug_fixes: 5,
      improvements: 3
    },
    {
      id: 4,
      platform: 'ios',
      version: '2.0.5',
      build_number: '205',
      status: 'deprecated',
      release_date: '2023-11-30',
      download_count: 7891,
      rating: 4.5,
      size_mb: 51.2,
      min_os_version: 'iOS 13.0',
      features: ['Basic functionality'],
      bug_fixes: 5,
      improvements: 3
    }
  ];

  const appAnalytics = [
    {
      id: 1,
      metric: 'Daily Active Users',
      value: 12543,
      change: '+12.5%',
      trend: 'up',
      platform: 'all',
      date_range: 'Last 30 days'
    },
    {
      id: 2,
      metric: 'Session Duration',
      value: '8m 32s',
      change: '+5.2%',
      trend: 'up',
      platform: 'all',
      date_range: 'Last 30 days'
    },
    {
      id: 3,
      metric: 'Crash Rate',
      value: '0.12%',
      change: '-0.03%',
      trend: 'down',
      platform: 'android',
      date_range: 'Last 30 days'
    },
    {
      id: 4,
      metric: 'App Store Rating',
      value: 4.65,
      change: '+0.1',
      trend: 'up',
      platform: 'ios',
      date_range: 'Current'
    }
  ];

  const permissions = [
    {
      id: 1,
      name: 'Camera',
      platform: 'both',
      required: false,
      purpose: 'Upload listing photos',
      status: 'granted',
      usage_rate: 78.5,
      last_updated: '2024-01-15'
    },
    {
      id: 2,
      name: 'Location',
      platform: 'both',
      required: true,
      purpose: 'Show nearby listings',
      status: 'granted',
      usage_rate: 92.1,
      last_updated: '2024-01-15'
    },
    {
      id: 3,
      name: 'Notifications',
      platform: 'both',
      required: false,
      purpose: 'Message alerts',
      status: 'granted',
      usage_rate: 67.3,
      last_updated: '2024-01-15'
    },
    {
      id: 4,
      name: 'Contacts',
      platform: 'both',
      required: false,
      purpose: 'Share listings',
      status: 'granted',
      usage_rate: 45.2,
      last_updated: '2024-01-15'
    },
    {
      id: 5,
      name: 'Storage',
      platform: 'both',
      required: true,
      purpose: 'Save offline data',
      status: 'granted',
      usage_rate: 100.0,
      last_updated: '2024-01-15'
    }
  ];

  const buildStatus = [
    {
      id: 1,
      platform: 'android',
      version: '2.2.0',
      build_number: '215',
      status: 'building',
      progress: 75,
      started_at: '2024-01-15 14:30',
      estimated_completion: '2024-01-15 15:00',
      build_type: 'release',
      triggered_by: 'auto'
    },
    {
      id: 2,
      platform: 'ios',
      version: '2.2.0',
      build_number: '215',
      status: 'queued',
      progress: 0,
      started_at: null,
      estimated_completion: '2024-01-15 16:00',
      build_type: 'release',
    }
  ];

  const filteredVersions = appVersions.filter(version => {
    const matchesSearch = version.version.toLowerCase().includes((searchTerm || '').toLowerCase()) ||
      version.platform.toLowerCase().includes((searchTerm || '').toLowerCase());
    const matchesFilter = filterStatus === 'all' || version.status === filterStatus;
    const matchesTab = activeTab === 0 ||
      (activeTab === 1 && version.platform === 'android') ||
      (activeTab === 2 && version.platform === 'ios');
    return matchesSearch && matchesFilter && matchesTab;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'published': return 'success';
      case 'building': return 'warning';
      case 'queued': return 'info';
      case 'failed': return 'error';
      case 'deprecated': return 'default';
      default: return 'default';
    }
  };

  const getPlatformIcon = (platform) => {
    switch (platform) {
      case 'android': return <Android sx={{ fontSize: 20 }} />;
      case 'ios': return <Apple sx={{ fontSize: 20 }} />;
      case 'both': return <Smartphone sx={{ fontSize: 20 }} />;
      default: return <Smartphone sx={{ fontSize: 20 }} />;
    }
  };

  const getPermissionIcon = (name) => {
    switch (name.toLowerCase()) {
      case 'camera': return <Camera sx={{ fontSize: 20 }} />;
      case 'location': return <Place sx={{ fontSize: 20 }} />;
      case 'notifications': return <Notifications sx={{ fontSize: 20 }} />;
      case 'contacts': return <Contacts sx={{ fontSize: 20 }} />;
      case 'storage': return <Storage sx={{ fontSize: 20 }} />;
      default: return <Settings sx={{ fontSize: 20 }} />;
    }
  };

  const handleItemSelect = (versionId) => {
    setSelectedItems(prev =>
      prev.includes(versionId)
        ? prev.filter(id => id !== versionId)
        : [...prev, versionId]
    );
  };

  const handleBulkAction = (action) => {
    console.log(`Bulk action: ${action} on versions:`, selectedItems);
  };

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" fontWeight="bold">
          Mobile App Management
        </Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button variant="outlined" startIcon={<Build />} onClick={() => setBuildDialog(true)}>
            Build New Version
          </Button>
          <Button variant="contained" startIcon={<Upload />}>
            Deploy to Store
          </Button>
        </Box>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Smartphone sx={{ fontSize: 40, color: '#2196F3', mb: 1 }} />
              <Typography variant="h5" fontWeight="bold">28,310</Typography>
              <Typography variant="body2" color="text.secondary">Total Downloads</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Assessment sx={{ fontSize: 40, color: '#4CAF50', mb: 1 }} />
              <Typography variant="h5" fontWeight="bold">4.65</Typography>
              <Typography variant="body2" color="text.secondary">Average Rating</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Speed sx={{ fontSize: 40, color: '#FF9800', mb: 1 }} />
              <Typography variant="h5" fontWeight="bold">2.1.0</Typography>
              <Typography variant="body2" color="text.secondary">Latest Version</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <BugReport sx={{ fontSize: 40, color: '#F44336', mb: 1 }} />
              <Typography variant="h5" fontWeight="bold">0.12%</Typography>
              <Typography variant="body2" color="text.secondary">Crash Rate</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Build Status Alert */}
      {buildStatus.filter(build => build.status === 'building').length > 0 && (
        <Alert severity="info" sx={{ mb: 3 }}>
          <Typography variant="body2">
            <strong>{buildStatus.filter(build => build.status === 'building').length} builds</strong> in progress. Check build status below.
          </Typography>
        </Alert>
      )}

      {/* Tabs for Platforms */}
      <Card sx={{ mb: 3 }}>
        <Tabs value={activeTab} onChange={handleTabChange} variant="scrollable">
          <Tab label="All Versions" />
          <Tab label="Android" />
          <Tab label="iOS" />
        </Tabs>
      </Card>

      {/* Filters and Search */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                placeholder="Search versions..."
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
                  <MenuItem value="published">Published</MenuItem>
                  <MenuItem value="building">Building</MenuItem>
                  <MenuItem value="queued">Queued</MenuItem>
                  <MenuItem value="failed">Failed</MenuItem>
                  <MenuItem value="deprecated">Deprecated</MenuItem>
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
                    <Button variant="contained" color="success" onClick={() => handleBulkAction('publish')}>
                      Publish Selected
                    </Button>
                    <Button variant="contained" color="error" onClick={() => handleBulkAction('deprecate')}>
                      Deprecate Selected
                    </Button>
                  </>
                )}
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* App Versions Table */}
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
                          setSelectedItems(filteredVersions.map(version => version.id));
                        } else {
                          setSelectedItems([]);
                        }
                      }}
                    />
                  </TableCell>
                  <TableCell>Version</TableCell>
                  <TableCell>Platform</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Downloads</TableCell>
                  <TableCell>Rating</TableCell>
                  <TableCell>Size</TableCell>
                  <TableCell>Release Date</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredVersions.map((version) => (
                  <TableRow key={version.id}>
                    <TableCell padding="checkbox">
                      <input
                        type="checkbox"
                        checked={selectedItems.includes(version.id)}
                        onChange={() => handleItemSelect(version.id)}
                      />
                    </TableCell>
                    <TableCell>
                      <Box>
                        <Typography variant="body2" fontWeight="medium">
                          v{version.version}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Build {version.build_number}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        {getPlatformIcon(version.platform)}
                        <Typography variant="body2" sx={{ textTransform: 'capitalize' }}>
                          {version.platform}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={version.status}
                        color={getStatusColor(version.status)}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {version.download_count.toLocaleString()}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography variant="body2">
                          {version.rating}
                        </Typography>
                        <Star sx={{ fontSize: 16, color: '#FFD700' }} />
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {version.size_mb} MB
                      </Typography>
                    </TableCell>
                    <TableCell>{version.release_date}</TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <Tooltip title="View Details">
                          <IconButton size="small" color="primary">
                            <Visibility />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Edit Version">
                          <IconButton size="small" color="success">
                            <Edit />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Download">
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

      {/* App Analytics Section */}
      <Card sx={{ mt: 3 }}>
        <CardContent>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            App Analytics
          </Typography>
          <Grid container spacing={2}>
            {appAnalytics.map((metric) => (
              <Grid item xs={12} sm={6} md={3} key={metric.id}>
                <Paper variant="outlined" sx={{ p: 2 }}>
                  <Typography variant="h6" fontWeight="bold">
                    {metric.value}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {metric.metric}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                    <Chip
                      label={metric.change}
                      color={metric.trend === 'up' ? 'success' : 'error'}
                      size="small"
                    />
                    <Typography variant="caption" color="text.secondary" sx={{ ml: 1 }}>
                      {metric.date_range}
                    </Typography>
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>

      {/* Build Status Section */}
      <Card sx={{ mt: 3 }}>
        <CardContent>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Build Status
          </Typography>
          <List>
            {buildStatus.map((build) => (
              <ListItem key={build.id} divider>
                <ListItemIcon>
                  {getPlatformIcon(build.platform)}
                </ListItemIcon>
                <ListItemText
                  primary={`v${build.version} (Build ${build.build_number})`}
                  secondary={`${build.build_type} • ${build.status}`}
                />
                <ListItemSecondaryAction>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 200 }}>
                    {build.status === 'building' && (
                      <>
                        <LinearProgress
                          variant="determinate"
                          value={build.progress}
                          sx={{ flex: 1, mr: 1 }}
                        />
                        <Typography variant="caption">
                          {build.progress}%
                        </Typography>
                      </>
                    )}
                    <Chip
                      label={build.status}
                      color={getStatusColor(build.status)}
                      size="small"
                    />
                  </Box>
                </ListItemSecondaryAction>
              </ListItem>
            ))}
          </List>
        </CardContent>
      </Card>

      {/* Permissions Section */}
      <Card sx={{ mt: 3 }}>
        <CardContent>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            App Permissions
          </Typography>
          <List>
            {permissions.map((permission) => (
              <ListItem key={permission.id} divider>
                <ListItemIcon>
                  {getPermissionIcon(permission.name)}
                </ListItemIcon>
                <ListItemText
                  primary={permission.name}
                  secondary={`${permission.purpose} • ${permission.platform} • Usage: ${permission.usage_rate}%`}
                />
                <ListItemSecondaryAction>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    {permission.required && (
                      <Chip
                        label="Required"
                        color="error"
                        size="small"
                      />
                    )}
                    <Chip
                      label={permission.status}
                      color="success"
                      size="small"
                    />
                  </Box>
                </ListItemSecondaryAction>
              </ListItem>
            ))}
          </List>
        </CardContent>
      </Card>

      {/* Build New Version Dialog */}
      <Dialog open={buildDialog} onClose={() => setBuildDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Build New Version</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            Configure and trigger a new build for Android and iOS platforms.
          </Typography>
          {/* Build configuration form fields here */}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setBuildDialog(false)}>Cancel</Button>
          <Button variant="contained">Start Build</Button>
        </DialogActions>
      </Dialog>

      {/* Version Details Dialog */}
      <Dialog open={versionDialog} onClose={() => setVersionDialog(false)} maxWidth="lg" fullWidth>
        <DialogTitle>Version Details</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            View detailed information about app version and release notes.
          </Typography>
          {/* Version details here */}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setVersionDialog(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default MobileAppScreen;
