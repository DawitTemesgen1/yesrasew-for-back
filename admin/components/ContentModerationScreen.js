import React, { useState } from 'react';
import {
  Box, Grid, Card, CardContent, Typography, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, Button, Chip,
  TextField, FormControl, InputLabel, Select, MenuItem, IconButton,
  Switch, FormControlLabel, Dialog, DialogTitle, DialogContent,
  DialogActions, Avatar, Badge, Tabs, Tab, Divider, List, ListItem,
  ListItemText, ListItemIcon, ListItemSecondaryAction, Alert,
  LinearProgress, Paper, Stack
} from '@mui/material';
import {
  Search, Refresh, Visibility, Edit, Delete, CheckCircle, Cancel,
  Add, Security, Warning, Report, Flag, ThumbUp, ThumbDown,
  Block, Person, Comment, Image, Article, Link,
  PriorityHigh, Schedule, History, FilterList, Shield,
  Gavel, Policy, Verified, Pending, NotInterested
} from '@mui/icons-material';

const ContentModerationScreen = ({ t, handleRefresh, refreshing, searchTerm, setSearchTerm, filterStatus, setFilterStatus }) => {
  const [selectedItems, setSelectedItems] = useState([]);
  const [activeTab, setActiveTab] = useState(0);
  const [reviewDialog, setReviewDialog] = useState(false);
  const [rulesDialog, setRulesDialog] = useState(false);

  const reportedContent = [
    {
      id: 1,
      type: 'listing',
      title: 'Luxury Apartment in Bole',
      category: 'real_estate',
      reporter: 'user123',
      reason: 'misleading_information',
      description: 'Photos do not match actual property',
      status: 'pending',
      severity: 'medium',
      reported_at: '2024-01-15 14:30',
      content_id: 'L-1234',
      reports_count: 3
    },
    {
      id: 2,
      type: 'comment',
      title: 'Comment on Tender #567',
      category: 'tender',
      reporter: 'admin_user',
      reason: 'inappropriate_language',
      description: 'Contains offensive language',
      status: 'under_review',
      severity: 'high',
      reported_at: '2024-01-15 12:15',
      content_id: 'C-567',
      reports_count: 5
    },
    {
      id: 3,
      type: 'user_profile',
      title: 'User Profile: john_doe',
      category: 'user',
      reporter: 'system',
      reason: 'fake_account',
      description: 'Suspicious activity detected',
      status: 'pending',
      severity: 'high',
      reported_at: '2024-01-15 10:45',
      content_id: 'U-789',
      reports_count: 2
    },
    {
      id: 4,
      type: 'image',
      title: 'Image in Car Listing',
      category: 'vehicles',
      reporter: 'user456',
      reason: 'inappropriate_content',
      description: 'Image contains offensive material',
      status: 'resolved',
      severity: 'high',
      reported_at: '2024-01-14 16:20',
      content_id: 'I-1011',
      reports_count: 8
    },
    {
      id: 5,
      type: 'listing',
      title: 'Job Posting: Software Developer',
      category: 'jobs',
      reporter: 'user789',
      reason: 'spam',
      description: 'Repeated posting of same job',
      status: 'pending',
      severity: 'low',
      reported_at: '2024-01-14 09:30',
      content_id: 'L-1213',
      reports_count: 1
    }
  ];

  const moderationRules = [
    {
      id: 1,
      name: 'No Inappropriate Language',
      category: 'content',
      type: 'automatic',
      severity: 'medium',
      action: 'flag_for_review',
      status: 'active',
      matches_count: 45,
      last_triggered: '2024-01-15 12:15'
    },
    {
      id: 2,
      name: 'Duplicate Listings Detection',
      category: 'listings',
      type: 'automatic',
      severity: 'low',
      action: 'flag_for_review',
      status: 'active',
      matches_count: 12,
      last_triggered: '2024-01-14 09:30'
    },
    {
      id: 3,
      name: 'Spam Detection',
      category: 'content',
      type: 'automatic',
      severity: 'high',
      action: 'auto_reject',
      status: 'active',
      matches_count: 89,
      last_triggered: '2024-01-15 14:30'
    },
    {
      id: 4,
      name: 'Image Content Filter',
      category: 'media',
      type: 'automatic',
      severity: 'high',
      action: 'flag_for_review',
      status: 'active',
      matches_count: 3,
      last_triggered: '2024-01-14 16:20'
    }
  ];

  const filteredReports = reportedContent.filter(report => {
    const matchesSearch = report.title.toLowerCase().includes((searchTerm || '').toLowerCase()) ||
      report.reason.toLowerCase().includes((searchTerm || '').toLowerCase());
    const matchesFilter = filterStatus === 'all' || report.status === filterStatus;
    const matchesTab = activeTab === 0 ||
      (activeTab === 1 && report.status === 'pending') ||
      (activeTab === 2 && report.status === 'under_review') ||
      (activeTab === 3 && report.status === 'resolved');
    return matchesSearch && matchesFilter && matchesTab;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'warning';
      case 'under_review': return 'info';
      case 'resolved': return 'success';
      case 'rejected': return 'error';
      default: return 'default';
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'error';
      case 'medium': return 'warning';
      case 'low': return 'success';
      default: return 'default';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'listing': return <Article sx={{ fontSize: 20 }} />;
      case 'comment': return <Comment sx={{ fontSize: 20 }} />;
      case 'user_profile': return <Person sx={{ fontSize: 20 }} />;
      case 'image': return <Image sx={{ fontSize: 20 }} />;
      case 'link': return <Link sx={{ fontSize: 20 }} />;
      default: return <Report sx={{ fontSize: 20 }} />;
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

  const handleApprove = (reportId) => {
    console.log(`Approve report: ${reportId}`);
  };

  const handleReject = (reportId) => {
    console.log(`Reject report: ${reportId}`);
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" fontWeight="bold">
          Content Moderation
        </Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button variant="outlined" startIcon={<Policy />} onClick={() => setRulesDialog(true)}>
            Manage Rules
          </Button>
          <Button variant="contained" startIcon={<Security />}>
            Review Queue
          </Button>
        </Box>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Report sx={{ fontSize: 40, color: '#FF9800', mb: 1 }} />
              <Typography variant="h5" fontWeight="bold">19</Typography>
              <Typography variant="body2" color="text.secondary">Pending Reviews</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Security sx={{ fontSize: 40, color: '#F44336', mb: 1 }} />
              <Typography variant="h5" fontWeight="bold">8</Typography>
              <Typography variant="body2" color="text.secondary">High Priority</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <CheckCircle sx={{ fontSize: 40, color: '#4CAF50', mb: 1 }} />
              <Typography variant="h5" fontWeight="bold">156</Typography>
              <Typography variant="body2" color="text.secondary">Resolved Today</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Shield sx={{ fontSize: 40, color: '#2196F3', mb: 1 }} />
              <Typography variant="h5" fontWeight="bold">4</Typography>
              <Typography variant="body2" color="text.secondary">Active Rules</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Alert for High Priority Items */}
      <Alert severity="warning" sx={{ mb: 3 }}>
        <Typography variant="body2">
          <strong>8 high priority items</strong> require immediate attention. Click "Review Queue" to handle them first.
        </Typography>
      </Alert>

      {/* Tabs for Status */}
      <Card sx={{ mb: 3 }}>
        <Tabs value={activeTab} onChange={handleTabChange} variant="scrollable">
          <Tab label="All Reports" />
          <Tab label="Pending" />
          <Tab label="Under Review" />
          <Tab label="Resolved" />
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
                  <MenuItem value="pending">Pending</MenuItem>
                  <MenuItem value="under_review">Under Review</MenuItem>
                  <MenuItem value="resolved">Resolved</MenuItem>
                  <MenuItem value="rejected">Rejected</MenuItem>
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
                    <Button variant="contained" color="success" onClick={() => handleBulkAction('approve')}>
                      Approve Selected
                    </Button>
                    <Button variant="contained" color="error" onClick={() => handleBulkAction('reject')}>
                      Reject Selected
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
                  <TableCell>Content</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Reporter</TableCell>
                  <TableCell>Reason</TableCell>
                  <TableCell>Severity</TableCell>
                  <TableCell>Reports</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Reported At</TableCell>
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
                          {report.title}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          ID: {report.content_id}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        {getTypeIcon(report.type)}
                        <Typography variant="body2" sx={{ textTransform: 'capitalize' }}>
                          {report.type.replace('_', ' ')}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>{report.reporter}</TableCell>
                    <TableCell>
                      <Box>
                        <Typography variant="body2" sx={{ textTransform: 'capitalize' }}>
                          {report.reason.replace('_', ' ')}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {report.description}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={report.severity}
                        color={getSeverityColor(report.severity)}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <Badge badgeContent={report.reports_count} color="error">
                        <Flag sx={{ fontSize: 20 }} />
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={report.status.replace('_', ' ')}
                        color={getStatusColor(report.status)}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>{report.reported_at}</TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <IconButton size="small" color="primary">
                          <Visibility />
                        </IconButton>
                        <IconButton size="small" color="success" onClick={() => handleApprove(report.id)}>
                          <ThumbUp />
                        </IconButton>
                        <IconButton size="small" color="error" onClick={() => handleReject(report.id)}>
                          <ThumbDown />
                        </IconButton>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Moderation Rules Section */}
      <Card sx={{ mt: 3 }}>
        <CardContent>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Active Moderation Rules
          </Typography>
          <List>
            {moderationRules.map((rule) => (
              <ListItem key={rule.id} divider>
                <ListItemIcon>
                  <Policy sx={{ color: rule.status === 'active' ? 'success.main' : 'text.secondary' }} />
                </ListItemIcon>
                <ListItemText
                  primary={rule.name}
                  secondary={`${rule.category} • ${rule.type} • ${rule.matches_count} matches • Last: ${rule.last_triggered}`}
                />
                <ListItemSecondaryAction>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Chip
                      label={rule.severity}
                      color={getSeverityColor(rule.severity)}
                      size="small"
                    />
                    <Chip
                      label={rule.status}
                      color={rule.status === 'active' ? 'success' : 'default'}
                      size="small"
                    />
                    <Switch
                      checked={rule.status === 'active'}
                      size="small"
                    />
                  </Box>
                </ListItemSecondaryAction>
              </ListItem>
            ))}
          </List>
        </CardContent>
      </Card>

      {/* Review Dialog */}
      <Dialog open={reviewDialog} onClose={() => setReviewDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Review Content</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            Review the reported content and take appropriate action.
          </Typography>
          {/* Review form fields here */}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setReviewDialog(false)}>Cancel</Button>
          <Button variant="contained" color="error">Reject Content</Button>
          <Button variant="contained" color="success">Approve Content</Button>
        </DialogActions>
      </Dialog>

      {/* Rules Dialog */}
      <Dialog open={rulesDialog} onClose={() => setRulesDialog(false)} maxWidth="lg" fullWidth>
        <DialogTitle>Manage Moderation Rules</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            Configure automatic content moderation rules and policies.
          </Typography>
          {/* Rules management here */}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setRulesDialog(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ContentModerationScreen;
