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
  Add, Security, Shield, Lock, Key, Password, Warning, Error,
  Block, Person, Devices, Router, Wifi, Email, Phone,
  Timeline, Assessment, FilterList, ExpandMore,
  Verified, Pending, Info, Schedule, History,
  Fingerprint, Face, SecurityUpdate, GppGood, GppBad,
  AdminPanelSettings, Privacy, Cookie, DataObject, LockOpen
} from '@mui/icons-material';

const SecurityScreen = ({ t, handleRefresh, refreshing, searchTerm, setSearchTerm, filterStatus, setFilterStatus }) => {
  const [selectedItems, setSelectedItems] = useState([]);
  const [activeTab, setActiveTab] = useState(0);
  const [policyDialog, setPolicyDialog] = useState(false);
  const [threatDialog, setThreatDialog] = useState(false);

  const securityEvents = [
    {
      id: 1,
      type: 'login_attempt',
      severity: 'medium',
      user: 'john.doe@email.com',
      ip_address: '192.168.1.100',
      location: 'Addis Ababa, Ethiopia',
      device: 'Chrome on Windows',
      status: 'failed',
      description: 'Failed login attempt - incorrect password',
      timestamp: '2024-01-15 14:30:25',
      action_taken: 'none'
    },
    {
      id: 2,
      type: 'password_change',
      severity: 'low',
      user: 'sarah.wilson@email.com',
      ip_address: '192.168.1.101',
      location: 'Bahir Dar, Ethiopia',
      device: 'Safari on iPhone',
      status: 'success',
      description: 'Password changed successfully',
      timestamp: '2024-01-15 12:15:10',
      action_taken: 'verified'
    },
    {
      id: 3,
      type: 'suspicious_activity',
      severity: 'high',
      user: 'unknown',
      ip_address: '45.123.45.67',
      location: 'Unknown',
      device: 'Unknown',
      status: 'blocked',
      description: 'Multiple failed login attempts from unusual location',
      timestamp: '2024-01-15 10:45:33',
      action_taken: 'ip_blocked'
    },
    {
      id: 4,
      type: 'account_locked',
      severity: 'high',
      user: 'mike.johnson@email.com',
      ip_address: '192.168.1.102',
      location: 'Hawassa, Ethiopia',
      device: 'Firefox on Android',
      status: 'resolved',
      description: 'Account automatically locked after multiple failed attempts',
      timestamp: '2024-01-14 18:20:15',
      action_taken: 'account_unlocked'
    },
    {
      id: 5,
      type: 'data_access',
      severity: 'medium',
      user: 'admin@yesrasew.com',
      ip_address: '192.168.1.10',
      location: 'Addis Ababa, Ethiopia',
      device: 'Chrome on macOS',
      status: 'success',
      description: 'Admin accessed sensitive user data',
      timestamp: '2024-01-14 15:30:45',
      action_taken: 'logged'
    }
  ];

  const securityPolicies = [
    {
      id: 1,
      name: 'Password Policy',
      category: 'authentication',
      status: 'active',
      description: 'Minimum 8 characters, uppercase, lowercase, numbers, special chars',
      enforcement_level: 'strict',
      last_updated: '2024-01-10',
      compliance_rate: 94.5,
      violations: 23
    },
    {
      id: 2,
      name: 'Two-Factor Authentication',
      category: 'authentication',
      status: 'active',
      description: '2FA required for admin and premium users',
      enforcement_level: 'moderate',
      last_updated: '2024-01-08',
      compliance_rate: 78.2,
      violations: 45
    },
    {
      id: 3,
      name: 'Session Timeout',
      category: 'session',
      status: 'active',
      description: 'Automatic logout after 30 minutes of inactivity',
      enforcement_level: 'strict',
      last_updated: '2024-01-05',
      compliance_rate: 100.0,
      violations: 0
    },
    {
      id: 4,
      name: 'IP Whitelisting',
      category: 'network',
      status: 'partial',
      description: 'Whitelist allowed IP addresses for admin access',
      enforcement_level: 'moderate',
      last_updated: '2024-01-03',
      compliance_rate: 67.8,
      violations: 12
    },
    {
      id: 5,
      name: 'Data Encryption',
      category: 'data',
      status: 'active',
      description: 'All sensitive data encrypted at rest and in transit',
      enforcement_level: 'strict',
      last_updated: '2024-01-01',
      compliance_rate: 100.0,
      violations: 0
    }
  ];

  const securityMetrics = [
    {
      id: 1,
      metric: 'Security Score',
      value: '87.5%',
      change: '+2.3%',
      trend: 'up',
      status: 'good'
    },
    {
      id: 2,
      metric: 'Failed Login Attempts',
      value: 156,
      change: '-12.5%',
      trend: 'down',
      status: 'good'
    },
    {
      id: 3,
      metric: 'Blocked IPs',
      value: 23,
      change: '+5',
      trend: 'up',
      status: 'warning'
    },
    {
      id: 4,
      metric: 'Security Incidents',
      value: 8,
      change: '-3',
      trend: 'down',
      status: 'good'
    }
  ];

  const activeThreats = [
    {
      id: 1,
      type: 'brute_force_attack',
      severity: 'high',
      source_ip: '45.123.45.67',
      target: 'login_endpoint',
      status: 'active',
      started_at: '2024-01-15 10:30',
      attempts: 234,
      blocked: true,
      description: 'Brute force attack on login endpoint'
    },
    {
      id: 2,
      type: 'sql_injection',
      severity: 'critical',
      source_ip: '78.90.123.45',
      target: 'api_endpoint',
      status: 'mitigated',
      started_at: '2024-01-14 15:45',
      attempts: 12,
      blocked: true,
      description: 'SQL injection attempt blocked by WAF'
    },
    {
      id: 3,
      type: 'ddos_attack',
      severity: 'medium',
      source_ip: 'multiple',
      target: 'web_server',
      status: 'active',
      started_at: '2024-01-13 09:15',
      attempts: 5678,
      blocked: true,
      description: 'DDoS attack attempt blocked by firewall'
    }
  ];

  const filteredEvents = securityEvents.filter(event => {
    const matchesSearch = event.type.toLowerCase().includes((searchTerm || '').toLowerCase()) ||
      event.description.toLowerCase().includes((searchTerm || '').toLowerCase());
    const matchesFilter = filterStatus === 'all' || event.severity === filterStatus;
    const matchesTab = activeTab === 0 ||
      (activeTab === 1 && event.severity === 'high') ||
      (activeTab === 2 && event.severity === 'medium') ||
      (activeTab === 3 && event.severity === 'low');
    return matchesSearch && matchesFilter && matchesTab;
  });

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'error';
      case 'high': return 'error';
      case 'medium': return 'warning';
      case 'low': return 'success';
      case 'info': return 'info';
      default: return 'default';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'success';
      case 'blocked': return 'error';
      case 'failed': return 'error';
      case 'success': return 'success';
      case 'resolved': return 'success';
      case 'partial': return 'warning';
      default: return 'default';
    }
  };

  const getEventIcon = (type) => {
    switch (type) {
      case 'login_attempt': return <Person sx={{ fontSize: 20 }} />;
      case 'password_change': return <Password sx={{ fontSize: 20 }} />;
      case 'suspicious_activity': return <Warning sx={{ fontSize: 20 }} />;
      case 'account_locked': return <Lock sx={{ fontSize: 20 }} />;
      case 'data_access': return <DataObject sx={{ fontSize: 20 }} />;
      default: return <Security sx={{ fontSize: 20 }} />;
    }
  };

  const handleItemSelect = (eventId) => {
    setSelectedItems(prev =>
      prev.includes(eventId)
        ? prev.filter(id => id !== eventId)
        : [...prev, eventId]
    );
  };

  const handleBulkAction = (action) => {
    console.log(`Bulk action: ${action} on events:`, selectedItems);
  };

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const handleBlockIP = (ipAddress) => {
    console.log(`Block IP: ${ipAddress}`);
  };

  const handleUnlockAccount = (userId) => {
    console.log(`Unlock account: ${userId}`);
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" fontWeight="bold">
          Security Management
        </Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button variant="outlined" startIcon={<Shield />} onClick={() => setPolicyDialog(true)}>
            Security Policies
          </Button>
          <Button variant="contained" startIcon={<SecurityUpdate />} onClick={() => setThreatDialog(true)}>
            Threat Detection
          </Button>
        </Box>
      </Box>

      {/* Security Alert */}
      {activeThreats.filter(threat => threat.severity === 'critical').length > 0 && (
        <Alert severity="error" sx={{ mb: 3 }}>
          <Typography variant="body2">
            <strong>{activeThreats.filter(threat => threat.severity === 'critical').length} critical threats</strong> detected! Immediate action required.
          </Typography>
        </Alert>
      )}

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Security sx={{ fontSize: 40, color: '#2196F3', mb: 1 }} />
              <Typography variant="h5" fontWeight="bold">87.5%</Typography>
              <Typography variant="body2" color="text.secondary">Security Score</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Error sx={{ fontSize: 40, color: '#F44336', mb: 1 }} />
              <Typography variant="h5" fontWeight="bold">8</Typography>
              <Typography variant="body2" color="text.secondary">Security Incidents</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Block sx={{ fontSize: 40, color: '#FF9800', mb: 1 }} />
              <Typography variant="h5" fontWeight="bold">23</Typography>
              <Typography variant="body2" color="text.secondary">Blocked IPs</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <GppGood sx={{ fontSize: 40, color: '#4CAF50', mb: 1 }} />
              <Typography variant="h5" fontWeight="bold">156</Typography>
              <Typography variant="body2" color="text.secondary">Failed Attempts</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Security Metrics Section */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Security Metrics
          </Typography>
          <Grid container spacing={2}>
            {securityMetrics.map((metric) => (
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
                    <Chip
                      label={metric.status}
                      color={metric.status === 'good' ? 'success' : 'warning'}
                      size="small"
                      sx={{ ml: 1 }}
                    />
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>

      {/* Active Threats Section */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Active Threats
          </Typography>
          <List>
            {activeThreats.map((threat) => (
              <ListItem key={threat.id} divider>
                <ListItemIcon>
                  {threat.severity === 'critical' ? (
                    <Error sx={{ color: 'error.main' }} />
                  ) : threat.severity === 'high' ? (
                    <Warning sx={{ color: 'warning.main' }} />
                  ) : (
                    <Info sx={{ color: 'info.main' }} />
                  )}
                </ListItemIcon>
                <ListItemText
                  primary={threat.type.replace('_', ' ').toUpperCase()}
                  secondary={`${threat.description} • Source: ${threat.source_ip} • Attempts: ${threat.attempts}`}
                />
                <ListItemSecondaryAction>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Chip
                      label={threat.severity}
                      color={getSeverityColor(threat.severity)}
                      size="small"
                    />
                    <Chip
                      label={threat.status}
                      color={getStatusColor(threat.status)}
                      size="small"
                    />
                  </Box>
                </ListItemSecondaryAction>
              </ListItem>
            ))}
          </List>
        </CardContent>
      </Card>

      {/* Tabs for Event Severity */}
      <Card sx={{ mb: 3 }}>
        <Tabs value={activeTab} onChange={handleTabChange} variant="scrollable">
          <Tab label="All Events" />
          <Tab label="High Severity" />
          <Tab label="Medium Severity" />
          <Tab label="Low Severity" />
        </Tabs>
      </Card>

      {/* Filters and Search */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                placeholder="Search security events..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{ startAdornment: <Search sx={{ mr: 1 }} /> }}
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <FormControl fullWidth>
                <InputLabel>Severity</InputLabel>
                <Select
                  value={filterStatus}
                  label="Severity"
                  onChange={(e) => setFilterStatus(e.target.value)}
                >
                  <MenuItem value="all">All Severity</MenuItem>
                  <MenuItem value="critical">Critical</MenuItem>
                  <MenuItem value="high">High</MenuItem>
                  <MenuItem value="medium">Medium</MenuItem>
                  <MenuItem value="low">Low</MenuItem>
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
                    <Button variant="contained" color="success" onClick={() => handleBulkAction('resolve')}>
                      Mark Resolved
                    </Button>
                    <Button variant="contained" color="warning" onClick={() => handleBulkAction('investigate')}>
                      Investigate
                    </Button>
                  </>
                )}
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Security Events Table */}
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
                          setSelectedItems(filteredEvents.map(event => event.id));
                        } else {
                          setSelectedItems([]);
                        }
                      }}
                    />
                  </TableCell>
                  <TableCell>Event</TableCell>
                  <TableCell>User</TableCell>
                  <TableCell>Location</TableCell>
                  <TableCell>Severity</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Timestamp</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredEvents.map((event) => (
                  <TableRow key={event.id}>
                    <TableCell padding="checkbox">
                      <input
                        type="checkbox"
                        checked={selectedItems.includes(event.id)}
                        onChange={() => handleItemSelect(event.id)}
                      />
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        {getEventIcon(event.type)}
                        <Box>
                          <Typography variant="body2" fontWeight="medium">
                            {event.type.replace('_', ' ').toUpperCase()}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {event.description}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {event.user}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {event.ip_address}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {event.location}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {event.device}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={event.severity}
                        color={getSeverityColor(event.severity)}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={event.status}
                        color={getStatusColor(event.status)}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {event.timestamp}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <Tooltip title="View Details">
                          <IconButton size="small" color="primary">
                            <Visibility />
                          </IconButton>
                        </Tooltip>
                        {event.type === 'suspicious_activity' && (
                          <Tooltip title="Block IP">
                            <IconButton size="small" color="error" onClick={() => handleBlockIP(event.ip_address)}>
                              <Block />
                            </IconButton>
                          </Tooltip>
                        )}
                        {event.type === 'account_locked' && (
                          <Tooltip title="Unlock Account">
                            <IconButton size="small" color="success" onClick={() => handleUnlockAccount(event.user)}>
                              <LockOpen />
                            </IconButton>
                          </Tooltip>
                        )}
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Security Policies Section */}
      <Card sx={{ mt: 3 }}>
        <CardContent>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Security Policies
          </Typography>
          <List>
            {securityPolicies.map((policy) => (
              <ListItem key={policy.id} divider>
                <ListItemIcon>
                  {policy.status === 'active' ? (
                    <CheckCircle sx={{ color: 'success.main' }} />
                  ) : (
                    <Pending sx={{ color: 'warning.main' }} />
                  )}
                </ListItemIcon>
                <ListItemText
                  primary={policy.name}
                  secondary={`${policy.description} • Compliance: ${policy.compliance_rate}% • Violations: ${policy.violations}`}
                />
                <ListItemSecondaryAction>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Chip
                      label={policy.enforcement_level}
                      color={policy.enforcement_level === 'strict' ? 'error' : 'warning'}
                      size="small"
                    />
                    <Chip
                      label={policy.status}
                      color={getStatusColor(policy.status)}
                      size="small"
                    />
                  </Box>
                </ListItemSecondaryAction>
              </ListItem>
            ))}
          </List>
        </CardContent>
      </Card>

      {/* Security Policies Dialog */}
      <Dialog open={policyDialog} onClose={() => setPolicyDialog(false)} maxWidth="lg" fullWidth>
        <DialogTitle>Security Policies Management</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            Configure and manage security policies and enforcement levels.
          </Typography>
          {/* Security policies management here */}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setPolicyDialog(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Threat Detection Dialog */}
      <Dialog open={threatDialog} onClose={() => setThreatDialog(false)} maxWidth="lg" fullWidth>
        <DialogTitle>Threat Detection & Response</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            Monitor and respond to security threats in real-time.
          </Typography>
          {/* Threat detection configuration here */}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setThreatDialog(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default SecurityScreen;
