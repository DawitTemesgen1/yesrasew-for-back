import React, { useState } from 'react';
import {
  Box, Grid, Card, CardContent, Typography, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, Button, Chip,
  TextField, FormControl, InputLabel, Select, MenuItem, IconButton,
  Switch, FormControlLabel, Dialog, DialogTitle, DialogContent,
  DialogActions, Avatar, Badge, Tabs, Tab, Divider, List, ListItem,
  ListItemText, ListItemIcon, ListItemSecondaryAction
} from '@mui/material';
import {
  Search, Refresh, Visibility, Edit, Delete, CheckCircle, Cancel,
  Add, Email, Send, Schedule, MarkEmailRead, MarkEmailUnread,
  PriorityHigh, People, Campaign, Notifications, Announcement,
  Sms, Phone, Mail, Drafts, SendTime, Report, Warning
} from '@mui/icons-material';

const CommunicationScreen = ({ t, handleRefresh, refreshing, searchTerm, setSearchTerm, filterStatus, setFilterStatus }) => {
  const [selectedItems, setSelectedItems] = useState([]);
  const [activeTab, setActiveTab] = useState(0);
  const [composeDialog, setComposeDialog] = useState(false);
  const [templateDialog, setTemplateDialog] = useState(false);

  const communications = [
    {
      id: 1,
      type: 'email',
      subject: 'Welcome to Yesra Sew Platform',
      recipient: 'All Users',
      category: 'announcement',
      status: 'sent',
      sent_at: '2024-01-15 10:30',
      opens: 1250,
      clicks: 89,
      priority: 'normal',
      scheduled: false
    },
    {
      id: 2,
      type: 'sms',
      subject: 'New Tender Opportunities Available',
      recipient: 'Premium Users',
      category: 'tender_alert',
      status: 'sent',
      sent_at: '2024-01-14 15:45',
      opens: 567,
      clicks: 45,
      priority: 'high',
      scheduled: false
    },
    {
      id: 3,
      type: 'email',
      subject: 'Platform Maintenance Notice',
      recipient: 'All Users',
      category: 'system',
      status: 'scheduled',
      sent_at: '2024-01-16 02:00',
      opens: 0,
      clicks: 0,
      priority: 'high',
      scheduled: true
    },
    {
      id: 4,
      type: 'notification',
      subject: 'Your listing has been approved',
      recipient: 'john.doe@email.com',
      category: 'listing_update',
      status: 'sent',
      sent_at: '2024-01-13 09:15',
      opens: 1,
      clicks: 1,
      priority: 'normal',
      scheduled: false
    },
    {
      id: 5,
      type: 'email',
      subject: 'Monthly Newsletter - January 2024',
      recipient: 'Subscribed Users',
      category: 'newsletter',
      status: 'draft',
      sent_at: null,
      opens: 0,
      clicks: 0,
      priority: 'normal',
      scheduled: false
    },
    {
      id: 6,
      type: 'sms',
      subject: 'Urgent: Account Security Alert',
      recipient: 'sarah.wilson@email.com',
      category: 'security',
      status: 'sent',
      sent_at: '2024-01-12 18:30',
      opens: 1,
      clicks: 1,
      priority: 'urgent',
      scheduled: false
    }
  ];

  const templates = [
    {
      id: 1,
      name: 'Welcome Email',
      type: 'email',
      category: 'onboarding',
      usage_count: 1250,
      last_used: '2024-01-15',
      status: 'active'
    },
    {
      id: 2,
      name: 'Tender Alert SMS',
      type: 'sms',
      category: 'tender',
      usage_count: 567,
      last_used: '2024-01-14',
      status: 'active'
    },
    {
      id: 3,
      name: 'Listing Approved',
      type: 'notification',
      category: 'listing',
      usage_count: 89,
      last_used: '2024-01-13',
      status: 'active'
    },
    {
      id: 4,
      name: 'Security Alert',
      type: 'email',
      category: 'security',
      usage_count: 45,
      last_used: '2024-01-12',
      status: 'active'
    }
  ];

  const filteredCommunications = communications.filter(comm => {
    const matchesSearch = comm.subject.toLowerCase().includes((searchTerm || '').toLowerCase()) ||
      comm.recipient.toLowerCase().includes((searchTerm || '').toLowerCase());
    const matchesFilter = filterStatus === 'all' || comm.status === filterStatus;
    const matchesTab = activeTab === 0 ||
      (activeTab === 1 && comm.type === 'email') ||
      (activeTab === 2 && comm.type === 'sms') ||
      (activeTab === 3 && comm.type === 'notification');
    return matchesSearch && matchesFilter && matchesTab;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'sent': return 'success';
      case 'scheduled': return 'warning';
      case 'draft': return 'info';
      case 'failed': return 'error';
      default: return 'default';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgent': return 'error';
      case 'high': return 'warning';
      case 'normal': return 'success';
      case 'low': return 'default';
      default: return 'default';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'email': return <Email sx={{ fontSize: 20 }} />;
      case 'sms': return <Sms sx={{ fontSize: 20 }} />;
      case 'notification': return <Notifications sx={{ fontSize: 20 }} />;
      default: return <Mail sx={{ fontSize: 20 }} />;
    }
  };

  const handleItemSelect = (commId) => {
    setSelectedItems(prev =>
      prev.includes(commId)
        ? prev.filter(id => id !== commId)
        : [...prev, commId]
    );
  };

  const handleBulkAction = (action) => {
    console.log(`Bulk action: ${action} on communications:`, selectedItems);
  };

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" fontWeight="bold">
          Communication Management
        </Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button variant="outlined" startIcon={<Add />} onClick={() => setTemplateDialog(true)}>
            Manage Templates
          </Button>
          <Button variant="contained" startIcon={<Send />} onClick={() => setComposeDialog(true)}>
            Compose Message
          </Button>
        </Box>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Email sx={{ fontSize: 40, color: '#2196F3', mb: 1 }} />
              <Typography variant="h5" fontWeight="bold">1,824</Typography>
              <Typography variant="body2" color="text.secondary">Total Sent</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <MarkEmailRead sx={{ fontSize: 40, color: '#4CAF50', mb: 1 }} />
              <Typography variant="h5" fontWeight="bold">1,819</Typography>
              <Typography variant="body2" color="text.secondary">Open Rate: 99.7%</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <People sx={{ fontSize: 40, color: '#FF9800', mb: 1 }} />
              <Typography variant="h5" fontWeight="bold">15.2K</Typography>
              <Typography variant="body2" color="text.secondary">Recipients Reached</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Campaign sx={{ fontSize: 40, color: '#9C27B0', mb: 1 }} />
              <Typography variant="h5" fontWeight="bold">4</Typography>
              <Typography variant="body2" color="text.secondary">Active Templates</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Tabs for Communication Types */}
      <Card sx={{ mb: 3 }}>
        <Tabs value={activeTab} onChange={handleTabChange} variant="scrollable">
          <Tab label="All Communications" />
          <Tab label="Email" />
          <Tab label="SMS" />
          <Tab label="Notifications" />
        </Tabs>
      </Card>

      {/* Filters and Search */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                placeholder="Search communications..."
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
                  <MenuItem value="sent">Sent</MenuItem>
                  <MenuItem value="scheduled">Scheduled</MenuItem>
                  <MenuItem value="draft">Draft</MenuItem>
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
                    <Button variant="contained" color="success" onClick={() => handleBulkAction('resend')}>
                      Resend Selected
                    </Button>
                    <Button variant="contained" color="error" onClick={() => handleBulkAction('delete')}>
                      Delete Selected
                    </Button>
                  </>
                )}
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Communications Table */}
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
                          setSelectedItems(filteredCommunications.map(comm => comm.id));
                        } else {
                          setSelectedItems([]);
                        }
                      }}
                    />
                  </TableCell>
                  <TableCell>Subject</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Recipient</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Priority</TableCell>
                  <TableCell>Performance</TableCell>
                  <TableCell>Sent At</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredCommunications.map((comm) => (
                  <TableRow key={comm.id}>
                    <TableCell padding="checkbox">
                      <input
                        type="checkbox"
                        checked={selectedItems.includes(comm.id)}
                        onChange={() => handleItemSelect(comm.id)}
                      />
                    </TableCell>
                    <TableCell>
                      <Box>
                        <Typography variant="body2" fontWeight="medium">
                          {comm.subject}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {comm.category}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        {getTypeIcon(comm.type)}
                        <Typography variant="body2" sx={{ textTransform: 'capitalize' }}>
                          {comm.type}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>{comm.recipient}</TableCell>
                    <TableCell>
                      <Chip
                        label={comm.status}
                        color={getStatusColor(comm.status)}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={comm.priority}
                        color={getPriorityColor(comm.priority)}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <Box>
                        <Typography variant="body2">
                          {comm.opens} opens / {comm.clicks} clicks
                        </Typography>
                        {comm.opens > 0 && (
                          <Typography variant="caption" color="text.secondary">
                            {((comm.clicks / comm.opens) * 100).toFixed(1)}% CTR
                          </Typography>
                        )}
                      </Box>
                    </TableCell>
                    <TableCell>
                      {comm.scheduled ? (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Schedule sx={{ fontSize: 16, color: 'warning.main' }} />
                          <Typography variant="body2">{comm.sent_at}</Typography>
                        </Box>
                      ) : (
                        <Typography variant="body2">{comm.sent_at}</Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <IconButton size="small" color="primary">
                          <Visibility />
                        </IconButton>
                        <IconButton size="small" color="success">
                          <Edit />
                        </IconButton>
                        <IconButton size="small" color="error">
                          <Delete />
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

      {/* Templates Section */}
      <Card sx={{ mt: 3 }}>
        <CardContent>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Communication Templates
          </Typography>
          <List>
            {templates.map((template) => (
              <ListItem key={template.id} divider>
                <ListItemIcon>
                  {getTypeIcon(template.type)}
                </ListItemIcon>
                <ListItemText
                  primary={template.name}
                  secondary={`${template.category} • Used ${template.usage_count} times • Last: ${template.last_used}`}
                />
                <ListItemSecondaryAction>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Chip
                      label={template.status}
                      color={template.status === 'active' ? 'success' : 'default'}
                      size="small"
                    />
                    <IconButton size="small" color="success">
                      <Edit />
                    </IconButton>
                    <IconButton size="small" color="error">
                      <Delete />
                    </IconButton>
                  </Box>
                </ListItemSecondaryAction>
              </ListItem>
            ))}
          </List>
        </CardContent>
      </Card>

      {/* Compose Message Dialog */}
      <Dialog open={composeDialog} onClose={() => setComposeDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Compose New Message</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Create and send a new communication to users.
          </Typography>
          {/* Compose form fields here */}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setComposeDialog(false)}>Cancel</Button>
          <Button variant="contained">Send Message</Button>
        </DialogActions>
      </Dialog>

      {/* Templates Dialog */}
      <Dialog open={templateDialog} onClose={() => setTemplateDialog(false)} maxWidth="lg" fullWidth>
        <DialogTitle>Manage Templates</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            Create and manage communication templates for different message types.
          </Typography>
          {/* Templates management here */}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setTemplateDialog(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default CommunicationScreen;
