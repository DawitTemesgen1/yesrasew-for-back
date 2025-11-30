import React, { useState, useEffect } from 'react';
import {
  Box, Drawer, List, ListItem, ListItemIcon, ListItemText,
  Divider, AppBar, Toolbar, Typography, IconButton, Tooltip,
  useTheme, alpha, useMediaQuery, Button, Menu as MenuComponent, MenuItem,
  Container, Grid, Fab, Card, CardContent, Avatar, Badge
} from '@mui/material';
import {
  ChevronLeft, MenuOpen,
  Dashboard as DashboardIcon, People, Assignment, Settings,
  Payments, Email, CheckCircle, Cancel, AccessTime, Visibility, Edit,
  Delete, Search, Refresh, TrendingUp, Category, CardMembership, History,
  Star, RateReview, BarChart, Security, Mail, Backup, Lock, Api, Support,
  PlayArrow, Smartphone, Gavel, Work, Home, DirectionsCar, Close,
  KeyboardArrowUp, Notifications, AccountCircle, Logout, LightMode, DarkMode, Menu, Business
} from '@mui/icons-material';
import { useTranslation } from 'react-i18next';

// Note: CSS files removed - styling now handled inline

// Icon mapping
const iconMap = {
  Dashboard: DashboardIcon,
  Assignment: Assignment,
  Home: Home,
  DirectionsCar: DirectionsCar,
  Work: Work,
  Category: Category,
  TrendingUp: TrendingUp,
  Settings: Settings,
  Email: Email,
  Payments: Payments,
  Security: Security,
  CardMembership: CardMembership,
  BarChart: BarChart,
  Gavel: Gavel,
  Smartphone: Smartphone,
  People: People,
  Backup: Backup,
  Api: Api,
  Support: Support,
  PlayArrow: PlayArrow,
  Help: Support,
  Business: Business
};

const ResponsiveAdminLayout = ({ 
  activeTab, 
  setActiveTab, 
  drawerOpen, 
  setDrawerOpen, 
  menuItems, 
  t, 
  children 
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileMenuAnchor, setMobileMenuAnchor] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const drawerWidth = isMobile ? 320 : 280;

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    if (isMobile) {
      setMobileMenuAnchor(null);
    }
  };

  const handleMobileMenuOpen = (event) => {
    setMobileMenuAnchor(event.currentTarget);
  };

  const handleMobileMenuClose = () => {
    setMobileMenuAnchor(null);
  };

  const handleDrawerToggle = () => {
    setDrawerOpen(!drawerOpen);
  };

  // Scroll to top functionality
  React.useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderMobileMenu = () => (
    <MenuComponent
      anchorEl={mobileMenuAnchor}
      open={Boolean(mobileMenuAnchor)}
      onClose={handleMobileMenuClose}
      PaperProps={{
        sx: {
          mt: 1.5,
          width: 280,
          maxHeight: '70vh',
          overflow: 'auto'
        }
      }}
    >
      <Box sx={{ p: 2, borderBottom: `1px solid ${theme.palette.divider}` }}>
        <Typography variant="h6" noWrap component="div">
          YesraSew Admin
        </Typography>
      </Box>
      <List sx={{ p: 1 }}>
        {menuItems.map((item) => {
          const IconComponent = iconMap[item.icon] || DashboardIcon;
          return (
            <MenuItem
              key={item.id}
              selected={activeTab === item.id}
              onClick={() => handleTabChange(item.id)}
              sx={{
                borderRadius: 1,
                mb: 0.5,
                '&.Mui-selected': {
                  bgcolor: alpha(theme.palette.primary.main, 0.1),
                  color: theme.palette.primary.main,
                  '&:hover': {
                    bgcolor: alpha(theme.palette.primary.main, 0.15),
                  },
                  '& .MuiListItemIcon-root': {
                    color: theme.palette.primary.main,
                  },
                },
                '&:hover': {
                  bgcolor: alpha(theme.palette.action.hover, 0.08),
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 40 }}>
                <IconComponent />
              </ListItemIcon>
              <ListItemText 
                primary={t(item.label)}
                primaryTypographyProps={{
                  fontSize: '0.875rem',
                  fontWeight: activeTab === item.id ? 600 : 400,
                }}
              />
            </MenuItem>
          );
        })}
      </List>
    </MenuComponent>
  );

  const renderDrawer = () => (
    <Drawer
      variant={isMobile ? "temporary" : "persistent"}
      anchor="left"
      open={drawerOpen}
      onClose={handleDrawerToggle}
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        zIndex: isMobile ? 1300 : 1200,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
          bgcolor: theme.palette.background.paper,
          borderRight: `1px solid ${theme.palette.divider}`,
          zIndex: isMobile ? 1300 : 1200,
          [theme.breakpoints.down('sm')]: {
            width: '100%',
            maxWidth: '320px',
          },
        },
      }}
      ModalProps={{
        keepMounted: true,
        BackdropProps: {
          sx: {
            zIndex: 1200
          }
        }
      }}
    >
      <Toolbar sx={{ 
        bgcolor: theme.palette.background.paper,
        borderBottom: `1px solid ${theme.palette.divider}`,
        px: { xs: 2, sm: 3 },
        py: { xs: 1.5, sm: 2 },
        minHeight: { xs: 64, sm: 72 }
      }}>
        <Typography 
          variant={isMobile ? "h6" : "h5"} 
          noWrap 
          component="div" 
          sx={{ 
            flexGrow: 1,
            fontSize: { xs: '1rem', sm: '1.125rem', md: '1.25rem' },
            fontWeight: 600,
            color: theme.palette.text.primary
          }}
        >
          {isMobile ? "Menu" : "YesraSew Admin"}
        </Typography>
        <IconButton 
          onClick={handleDrawerToggle}
          sx={{ 
            color: theme.palette.text.primary,
            '&:hover': {
              bgcolor: alpha(theme.palette.action.hover, 0.08),
            }
          }}
        >
          {isMobile ? <Close /> : <ChevronLeft />}
        </IconButton>
      </Toolbar>
      
      <Box sx={{ overflow: 'auto', flex: 1 }}>
        <List sx={{ 
          p: { xs: 1, sm: 2 },
          '& .MuiListItem-root': {
            borderRadius: { xs: 2, sm: 3 },
            mb: { xs: 0.5, sm: 1 },
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          }
        }}>
          {menuItems.map((item) => {
            const IconComponent = iconMap[item.icon] || DashboardIcon;
            return (
              <ListItem
                key={item.id}
                button
                selected={activeTab === item.id}
                onClick={() => handleTabChange(item.id)}
                sx={{
                  borderRadius: { xs: 2, sm: 3 },
                  mb: { xs: 0.5, sm: 1 },
                  py: { xs: 1.5, sm: 2 },
                  px: { xs: 2, sm: 3 },
                  minHeight: { xs: 56, sm: 64 },
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&.Mui-selected': {
                    background: alpha(theme.palette.primary.main, 0.1),
                    color: theme.palette.primary.main,
                    '&:hover': {
                      background: alpha(theme.palette.primary.main, 0.15),
                    },
                    '& .MuiListItemIcon-root': {
                      color: theme.palette.primary.main,
                    },
                  },
                  '&:hover': {
                    bgcolor: alpha(theme.palette.action.hover, 0.08),
                    transform: { xs: 'translateX(4px)', sm: 'none' },
                  },
                  '&:active': {
                    transform: { xs: 'translateX(2px)', sm: 'none' },
                  },
                }}
              >
                <ListItemIcon sx={{ 
                  minWidth: { xs: 32, sm: 40 },
                  mr: { xs: 2, sm: 3 },
                  fontSize: { xs: '1.25rem', sm: '1.5rem' },
                  color: 'inherit'
                }}>
                  <IconComponent />
                </ListItemIcon>
                <ListItemText 
                  primary={t(item.label)}
                  primaryTypographyProps={{
                    fontSize: { xs: '0.875rem', sm: '0.875rem', md: '0.875rem' },
                    fontWeight: activeTab === item.id ? 600 : 500,
                    noWrap: true,
                  }}
                />
              </ListItem>
            );
          })}
        </List>
      </Box>
    </Drawer>
  );

  const renderAppBar = () => (
    <AppBar
      position="fixed"
      sx={{
        width: `calc(100% - ${(!isMobile && drawerOpen) ? drawerWidth : 0}px)`,
        ml: `${(!isMobile && drawerOpen) ? drawerWidth : 0}px`,
        bgcolor: theme.palette.background.paper,
        color: theme.palette.text.primary,
        boxShadow: theme.shadows[1],
        transition: theme.transitions.create(['margin', 'width'], {
          easing: theme.transitions.easing.sharp,
          duration: theme.transitions.duration.leavingScreen,
        }),
        [theme.breakpoints.down('md')]: {
          width: '100%',
          ml: 0,
        },
      }}
    >
      <Toolbar sx={{ 
        px: { xs: 2, sm: 3 },
        minHeight: { xs: 56, sm: 64 },
        gap: { xs: 0.5, sm: 1 }
      }}>
        {!isMobile && !drawerOpen && (
          <IconButton
            color="inherit"
            aria-label="open drawer"
            onClick={handleDrawerToggle}
            edge="start"
            sx={{ 
              mr: 2,
              color: theme.palette.text.primary,
              '&:hover': {
                bgcolor: alpha(theme.palette.action.hover, 0.08),
              }
            }}
          >
            <MenuOpen />
          </IconButton>
        )}
        
        {isMobile && (
          <IconButton
            color="inherit"
            aria-label="open menu"
            onClick={handleDrawerToggle}
            edge="start"
            sx={{ 
              mr: { xs: 1, sm: 2 },
              color: theme.palette.text.primary,
              '&:hover': {
                bgcolor: alpha(theme.palette.action.hover, 0.08),
              }
            }}
          >
            <Menu />
          </IconButton>
        )}
        
        <Typography 
          variant={isMobile ? "h6" : "h6"} 
          noWrap 
          component="div" 
          sx={{ 
            flexGrow: 1,
            fontSize: { xs: '1rem', sm: '1.125rem', md: '1.25rem' },
            fontWeight: 500,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            color: theme.palette.text.primary
          }}
        >
          {t(menuItems.find(item => item.id === activeTab)?.label || 'dashboard')}
        </Typography>
        
        <Box sx={{ 
          display: 'flex', 
          gap: { xs: 0.5, sm: 1 },
          alignItems: 'center'
        }}>
          <Tooltip title="Refresh" arrow>
            <IconButton 
              color="inherit" 
              size={isMobile ? "small" : "medium"}
              sx={{ 
                color: theme.palette.text.primary,
                '&:hover': {
                  bgcolor: alpha(theme.palette.action.hover, 0.08),
                }
              }}
            >
              <Refresh />
            </IconButton>
          </Tooltip>
          <Tooltip title="Settings" arrow>
            <IconButton 
              color="inherit"
              size={isMobile ? "small" : "medium"}
              sx={{ 
                color: theme.palette.text.primary,
                '&:hover': {
                  bgcolor: alpha(theme.palette.action.hover, 0.08),
                }
              }}
            >
              <Settings />
            </IconButton>
          </Tooltip>
        </Box>
      </Toolbar>
    </AppBar>
  );

  return (
    <Box sx={{ display: 'flex', bgcolor: 'background.default', minHeight: '100vh' }}>
      {/* Mobile Menu */}
      {isMobile && renderMobileMenu()}
      
      {/* Drawer */}
      {(!isMobile || drawerOpen) && renderDrawer()}

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          transition: theme.transitions.create('margin', {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
          }),
          marginLeft: (!isMobile && drawerOpen) ? 0 : `-${drawerWidth}px`,
          [theme.breakpoints.down('sm')]: {
            marginLeft: 0,
          },
        }}
      >
        {/* AppBar */}
        {renderAppBar()}

        {/* Page Content */}
        <Toolbar sx={{ mb: 2 }} /> {/* Spacer for fixed AppBar */}
        
        <Container 
          maxWidth={false}
          sx={{ 
            px: { xs: 1, sm: 2, md: 3, lg: 4, xl: 6 },
            maxWidth: { xl: '1800px' },
            overflowX: 'hidden'
          }}
        >
          <Box sx={{ 
            py: { xs: 1, sm: 2 },
            minHeight: 'calc(100vh - 120px)',
            overflowX: 'hidden'
          }}>
            {children}
          </Box>
        </Container>
      </Box>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <Fab
          color="primary"
          size="small"
          onClick={scrollToTop}
          sx={{
            position: 'fixed',
            bottom: { xs: 16, sm: 24 },
            right: { xs: 16, sm: 24 },
            zIndex: 1000,
            opacity: 0.9,
            '&:hover': {
              opacity: 1,
            },
          }}
        >
          <KeyboardArrowUp />
        </Fab>
      )}
    </Box>
  );
};

export default ResponsiveAdminLayout;
