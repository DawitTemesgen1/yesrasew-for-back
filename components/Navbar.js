import React, { useState } from 'react';
import {
  AppBar, Toolbar, Typography, IconButton, Menu, MenuItem, Box, 
  Button, Paper, useMediaQuery, useTheme, Avatar, Badge, Tooltip
} from '@mui/material';
import {
  Home, Work, Gavel, Apartment, DirectionsCar, 
  Add as AddIcon, Notifications, AccountCircle, 
  Language, DarkMode, LightMode
} from '@mui/icons-material';
import QuickActionsToolbar from './QuickActionsToolbar';
import { useNavigate, useLocation } from 'react-router-dom';
import { alpha } from '@mui/material/styles';
import { useAuth } from '../contexts/AuthContext';
import logo from '../assets/logo.png';

const Navbar = ({ activeTab, setActiveTab, themeMode, setThemeMode }) => {
  const theme = useTheme();
  const [anchorEl, setAnchorEl] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { isAuthenticated, user, logout } = useAuth();

  const handleProfileMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  const handleNav = (path, index) => {
    setActiveTab(index);
    navigate(path);
  };

  const handleLogout = () => {
    logout();
    handleMenuClose();
    navigate('/');
  };

  const getValue = () => {
    const path = location.pathname;
    if (path === '/') return 0;
    if (path === '/tenders') return 1;
    if (path === '/jobs') return 2;
    if (path === '/homes') return 3;
    if (path === '/cars') return 4;
    return 0;
  };

  const renderMenu = (
    <Menu
      anchorEl={anchorEl}
      open={Boolean(anchorEl)}
      onClose={handleMenuClose}
      transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      PaperProps={{
        elevation: 4,
        sx: { borderRadius: 3, mt: 1.5, minWidth: 180 }
      }}
    >
      {isAuthenticated ? (
        <>
          <MenuItem onClick={() => { handleMenuClose(); navigate('/dashboard'); }}>
            <AccountCircle sx={{ mr: 1, fontSize: 20 }} /> Dashboard
          </MenuItem>
          <MenuItem onClick={() => { handleMenuClose(); navigate('/profile'); }}>
            <AccountCircle sx={{ mr: 1, fontSize: 20 }} /> Profile
          </MenuItem>
          <MenuItem onClick={handleLogout}>
            <AccountCircle sx={{ mr: 1, fontSize: 20 }} /> Logout
          </MenuItem>
        </>
      ) : (
        <>
          <MenuItem onClick={() => { handleMenuClose(); navigate('/login'); }}>
            <AccountCircle sx={{ mr: 1, fontSize: 20 }} /> Login
          </MenuItem>
          <MenuItem onClick={() => { handleMenuClose(); navigate('/register'); }}>
            <AddIcon sx={{ mr: 1, fontSize: 20 }} /> Register
          </MenuItem>
        </>
      )}
    </Menu>
  );

  const NavItem = ({ label, icon, index, path }) => {
    const isActive = activeTab === index;
    return (
      <Box
        onClick={() => handleNav(path, index)}
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          flex: 1,
          cursor: 'pointer',
          color: isActive ? 'primary.main' : 'text.secondary',
          transition: 'all 0.2s',
          '&:active': { transform: 'scale(0.95)' }
        }}
      >
        {React.cloneElement(icon, { color: isActive ? 'primary' : 'inherit', sx: { fontSize: 24 } })}
        <Typography variant="caption" sx={{ fontSize: '0.65rem', mt: 0.5, fontWeight: isActive ? 600 : 400 }}>
          {label}
        </Typography>
      </Box>
    );
  };

  if (!isMobile) {
    return (
      <>
        <AppBar
          position="sticky"
          color="inherit"
          elevation={0}
          sx={{
            backdropFilter: 'blur(20px)',
            backgroundColor: alpha(theme.palette.background.paper, 0.8),
            borderBottom: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
          }}
        >
          <Toolbar sx={{ minHeight: 80, px: { md: 4 } }}>
            <Box onClick={() => navigate('/')} sx={{ cursor: 'pointer', display: 'flex', alignItems: 'center', mr: 4 }}>
              <Box
                component="img"
                src={logo}
                sx={{ width: 40, height: 40, mr: 1.5, objectFit: 'contain' }}
                alt="Logo"
              />
              <Box>
                <Typography variant="h5" color="primary" sx={{ fontWeight: 800, lineHeight: 1, letterSpacing: '-0.5px' }}>
                  YesiraSew
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500, letterSpacing: '1px' }}>
                  QUALITY GOLD
                </Typography>
              </Box>
            </Box>

            <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'center', gap: 1 }}>
              {['Home', 'Tenders', 'Jobs', 'Homes', 'Cars'].map((label, idx) => {
                const isActive = activeTab === idx;
                return (
                  <Button
                    key={label}
                    onClick={() => handleNav(idx === 0 ? '/' : `/${label.toLowerCase()}`, idx)}
                    sx={{
                      color: isActive ? 'primary.main' : 'text.secondary',
                      fontWeight: isActive ? 700 : 500,
                      px: 2.5,
                      py: 1,
                      borderRadius: 3,
                      backgroundColor: isActive ? alpha(theme.palette.primary.main, 0.08) : 'transparent',
                      '&:hover': {
                        backgroundColor: isActive ? alpha(theme.palette.primary.main, 0.12) : alpha(theme.palette.text.primary, 0.04),
                      }
                    }}
                  >
                    {label}
                  </Button>
                );
              })}
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                sx={{
                  borderRadius: 3,
                  px: 3,
                  py: 1.2,
                  boxShadow: `0 8px 20px ${alpha(theme.palette.primary.main, 0.3)}`,
                  fontWeight: 600
                }}
              >
                Post Ad
              </Button>

              <Box sx={{ borderLeft: `1px solid ${theme.palette.divider}`, height: 32, mx: 1 }} />

              <Tooltip title="Toggle Theme">
                <IconButton onClick={() => setThemeMode(themeMode === 'light' ? 'dark' : 'light')} sx={{ border: `1px solid ${theme.palette.divider}` }}>
                  {themeMode === 'light' ? <DarkMode fontSize="small" /> : <LightMode fontSize="small" />}
                </IconButton>
              </Tooltip>

              <IconButton onClick={() => navigate('/notifications')} sx={{ border: `1px solid ${theme.palette.divider}` }}>
                <Notifications fontSize="small" />
              </IconButton>

              <IconButton onClick={handleProfileMenuOpen} sx={{ p: 0.5, border: `2px solid ${alpha(theme.palette.primary.main, 0.2)}` }}>
                <AccountCircle fontSize="large" color="primary" />
              </IconButton>
            </Box>
          </Toolbar>
        </AppBar>
        {renderMenu}
      </>
    );
  }

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          bgcolor: 'transparent',
          backdropFilter: 'blur(10px)',
          background: `linear-gradient(to bottom, ${alpha(theme.palette.background.default, 0.9)}, ${alpha(theme.palette.background.default, 0.0)})`,
          color: 'text.primary',
          border: 'none',
          pointerEvents: 'none'
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between', pointerEvents: 'auto', px: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Box
              component="img"
              src={logo}
              sx={{ width: 32, height: 32, mr: 0.5, objectFit: 'contain' }}
              alt="Logo"
            />
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
              <Typography variant="h6" sx={{ fontWeight: 800, color: 'primary.main', fontSize: '1.1rem', lineHeight: 1 }}>YesiraSew</Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500, fontSize: '0.6rem', letterSpacing: '0.5px', fontStyle: 'italic', mt: -0.5 }}>Purified Gold</Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <IconButton size="small" color="inherit">
              <Language fontSize="small" />
            </IconButton>
            <IconButton size="small" color="inherit">
              <Badge badgeContent={3} color="error">
                <Notifications fontSize="small" />
              </Badge>
            </IconButton>
            <IconButton size="small" onClick={handleProfileMenuOpen} color="inherit">
              <AccountCircle fontSize="small" />
            </IconButton>
            <IconButton size="small" onClick={() => setThemeMode(themeMode === 'light' ? 'dark' : 'light')} color="inherit">
              {themeMode === 'light' ? <DarkMode fontSize="small" /> : <LightMode fontSize="small" />}
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      <Box sx={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 1000 }}>
        {/* Fixed Post Ad Button */}
        <Box sx={{ position: 'absolute', bottom: 30, left: '50%', transform: 'translateX(-50%)', zIndex: 10 }}>
          <Button
            variant="contained"
            onClick={() => navigate('/listings/new')}
            sx={{
              borderRadius: '50%',
              width: 64,
              height: 64,
              minWidth: 64,
              boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.5)}`,
              border: `4px solid ${theme.palette.background.paper}`,
              '&:hover': { transform: 'scale(1.05)' },
            }}
          >
            <AddIcon fontSize="large" />
          </Button>
        </Box>

        {/* QuickActionsToolbar at bottom right */}
        <QuickActionsToolbar listing={null} user={user} />

        {/* Static Bottom Navigation Toolbar */}
        <Paper
          elevation={24}
          sx={{
            borderRadius: '20px 20px 0 0',
            overflow: 'hidden',
            bgcolor: alpha(theme.palette.background.paper, 0.95),
            backdropFilter: 'blur(20px)',
            borderTop: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
            height: 70,
            display: 'flex',
            alignItems: 'center',
            position: 'relative'
          }}
        >
          <Box sx={{ display: 'flex', width: '40%', justifyContent: 'space-around', pl: 2 }}>
            <NavItem label="Home" icon={<Home />} index={0} path="/" />
            <NavItem label="Tenders" icon={<Gavel />} index={1} path="/tenders" />
          </Box>

          {/* Center space for Post Ad button */}
          <Box sx={{ width: '20%', display: 'flex', justifyContent: 'center' }} />

          <Box sx={{ display: 'flex', width: '40%', justifyContent: 'space-around', pr: 2 }}>
            <NavItem label="Jobs" icon={<Work />} index={2} path="/jobs" />
            <NavItem label="Homes" icon={<Apartment />} index={3} path="/homes" />
            <NavItem label="Cars" icon={<DirectionsCar />} index={4} path="/cars" />
          </Box>
        </Paper>
      </Box>
      {renderMenu}
    </>
  );
};

export default Navbar;