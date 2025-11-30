import React, { useState, useEffect } from 'react';
import {
  Container, Typography, Box, Grid, Card, CardContent, Button, Avatar,
  Chip, useTheme, alpha, useMediaQuery, Stack, Divider, Dialog, DialogTitle, DialogContent, TextField, DialogActions, Tabs, Tab, IconButton, CircularProgress, Alert, List, ListItemButton, ListItemAvatar, ListItemText, Badge
} from '@mui/material';
import {
  Person, Edit, LocationOn, Email, Phone, Settings, Favorite,
  ShoppingBag, History, Star, Shield, Verified, CameraAlt, CalendarToday, Logout, Description, Work, Chat, AttachMoney, Language
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { formatDistanceToNow } from '../utils/dateUtils';
import apiService from '../services/api';
import toast from 'react-hot-toast';
import { useAuth } from '../contexts/AuthContext';

// Import Love Features
import TrustBadges from '../components/TrustBadges';
import UserReviews from '../components/UserReviews';
import GamificationRewards from '../components/GamificationRewards';
import LiveActivityIndicators from '../components/LiveActivityIndicators';
import QuickActionsToolbar from '../components/QuickActionsToolbar';

const ProfilePage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const { user: authUser, logout } = useAuth();
  const [activeTab, setActiveTab] = useState(0);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [userListings, setUserListings] = useState([]);
  const [userFavorites, setUserFavorites] = useState([]);
  const [userApplications, setUserApplications] = useState([]);
  const [userChats, setUserChats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editForm, setEditForm] = useState({});

  // Fetch user data and listings
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        setLoading(true);

        // Fetch user profile
        const profileData = await apiService.getProfile();
        setUser(profileData);
        setEditForm(profileData);

        // Fetch user's listings
        const listingsData = await apiService.getListings({ author_id: authUser?.id });
        setUserListings(listingsData.listings || listingsData || []);

        // Fetch user's favorites
        const favoritesData = await apiService.getFavorites();
        setUserFavorites(favoritesData.listings || favoritesData || []);

        // Fetch user's applications
        try {
          const applicationsData = await apiService.getMyApplications();
          setUserApplications(applicationsData || []);
        } catch (e) {
        }

        // Fetch user's chats
        try {
          const chatsData = await apiService.getConversations();
          setUserChats(chatsData || []);
        } catch (e) {
        }

      } catch (err) {
        setError('Failed to load profile data');
      } finally {
        setLoading(false);
      }
    };

    if (authUser) {
      fetchUserData();
    }
  }, [authUser]);

  const handleSaveProfile = async () => {
    try {
      const updatedUser = await apiService.updateProfile(editForm);
      setUser(updatedUser);
      setEditDialogOpen(false);
      toast.success('Profile updated successfully!');
    } catch (error) {
      toast.error('Failed to update profile');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const renderListings = () => (
    <Grid container spacing={3}>
      {userListings.length === 0 ? (
        <Grid item xs={12}>
          <Typography variant="body1" color="text.secondary" textAlign="center">
            You haven't posted any listings yet.
          </Typography>
        </Grid>
      ) : (
        userListings.map((listing) => (
          <Grid item xs={12} md={6} lg={4} key={listing.id}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {listing.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  {listing.description?.substring(0, 100)}...
                </Typography>
                <Stack direction="row" spacing={2} alignItems="center" sx={{ mt: 1 }}>
                  <Chip label={listing.status} size="small" color={listing.status === 'approved' ? 'success' : 'warning'} />
                  <Typography variant="caption" color="text.secondary">
                    Posted {listing.created_at ? formatDistanceToNow(new Date(listing.created_at), { addSuffix: true }) : 'recently'}
                  </Typography>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))
      )}
    </Grid>
  );

  const renderFavorites = () => (
    <Grid container spacing={3}>
      {userFavorites.length === 0 ? (
        <Grid item xs={12}>
          <Typography variant="body1" color="text.secondary" textAlign="center">
            You haven't favorited any listings yet.
          </Typography>
        </Grid>
      ) : (
        userFavorites.map((listing) => (
          <Grid item xs={12} md={6} lg={4} key={listing.id}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {listing.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  {listing.description?.substring(0, 100)}...
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Favorited {listing.favorited_at ? formatDistanceToNow(new Date(listing.favorited_at), { addSuffix: true }) : 'recently'}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))
      )}
    </Grid>
  );

  const renderApplications = () => (
    <Grid container spacing={3}>
      {userApplications.length === 0 ? (
        <Grid item xs={12}>
          <Typography variant="body1" color="text.secondary" textAlign="center">
            You haven't applied to any jobs yet.
          </Typography>
        </Grid>
      ) : (
        userApplications.map((app) => (
          <Grid item xs={12} md={6} key={app.id}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {app.job_title || 'Job Application'}
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  {app.company_name || 'Company'}
                </Typography>
                <Stack direction="row" spacing={2} alignItems="center" sx={{ mt: 1 }}>
                  <Chip label={app.status} size="small" color={app.status === 'accepted' ? 'success' : 'warning'} />
                  <Typography variant="caption" color="text.secondary">
                    Applied {app.created_at ? formatDistanceToNow(new Date(app.created_at), { addSuffix: true }) : 'recently'}
                  </Typography>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))
      )}
    </Grid>
  );

  const renderChats = () => (
    <List>
      {userChats.length === 0 ? (
        <Typography variant="body1" color="text.secondary" textAlign="center">No conversations yet.</Typography>
      ) : (
        userChats.map((chat) => {
          const otherParticipant = chat.participants?.find(p => p.id !== user?.id) || chat.participants?.[0];
          return (
            <ListItemButton key={chat.id} sx={{ borderRadius: 2, mb: 1 }} onClick={() => navigate('/chat')}>
              <ListItemAvatar>
                <Badge badgeContent={chat.unreadCount} color="error">
                  <Avatar src={otherParticipant?.avatarUrl}>{otherParticipant?.fullName?.[0]}</Avatar>
                </Badge>
              </ListItemAvatar>
              <ListItemText
                primary={otherParticipant?.fullName}
                secondary={chat.lastMessage?.content || 'No messages'}
                secondaryTypographyProps={{
                  noWrap: true,
                  sx: { maxWidth: 200 }
                }}
              />
              <Typography variant="caption" color="text.secondary">
                {chat.lastMessage?.createdAt ? formatDistanceToNow(new Date(chat.lastMessage.createdAt), { addSuffix: true }) : ''}
              </Typography>
            </ListItemButton>
          );
        })
      )}
    </List>
  );

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <CircularProgress />
      </Box>
    );
  }

  if (error || !user) {
    return (
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Alert severity="error">{error || 'User not found'}</Alert>
      </Container>
    );
  }

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', pb: isMobile ? 10 : 4 }}>
      {/* Quick Actions Toolbar */}
      <QuickActionsToolbar />
      
      {/* Header */}
      <Box sx={{ bgcolor: 'primary.main', color: 'white', py: 6 }}>
        <Container maxWidth="lg">
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} alignItems="center">
            <Box sx={{ position: 'relative' }}>
              <Avatar
                src={user.avatarUrl}
                sx={{
                  width: 120,
                  height: 120,
                  fontSize: '3rem',
                  bgcolor: 'white',
                  color: 'primary.main',
                  border: '4px solid white'
                }}
              >
                {user.fullName?.[0]}
              </Avatar>
              <IconButton
                sx={{
                  position: 'absolute',
                  bottom: 0,
                  right: 0,
                  bgcolor: 'white',
                  '&:hover': { bgcolor: 'grey.100' }
                }}
                size="small"
              >
                <CameraAlt color="primary" />
              </IconButton>
            </Box>
            <Box sx={{ flex: 1, textAlign: { xs: 'center', md: 'left' } }}>
              <Stack direction="row" spacing={1} alignItems="center" justifyContent={{ xs: 'center', md: 'flex-start' }}>
                <Typography variant="h4" fontWeight="bold">
                  {user.fullName}
                </Typography>
                {user.verified && <Verified sx={{ color: 'white' }} />}
              </Stack>
              <Typography variant="body1" sx={{ opacity: 0.9, mt: 0.5 }}>
                {user.bio || 'No bio provided'}
              </Typography>
              <Stack direction="row" spacing={2} sx={{ mt: 2 }} flexWrap="wrap" justifyContent={{ xs: 'center', md: 'flex-start' }}>
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <LocationOn sx={{ fontSize: 18 }} />
                  <Typography variant="body2">{user.location || 'Location not set'}</Typography>
                </Stack>
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <CalendarToday sx={{ fontSize: 18 }} />
                  <Typography variant="body2">Member since {user.createdAt ? new Date(user.createdAt).getFullYear() : '2024'}</Typography>
                </Stack>
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <Star sx={{ fontSize: 18 }} />
                  <Typography variant="body2">{user.rating || '0.0'} ({user.reviewsCount || 0} reviews)</Typography>
                </Stack>
              </Stack>
            </Box>
            <Stack spacing={1}>
              <Button
                variant="contained"
                startIcon={<Edit />}
                onClick={() => setEditDialogOpen(true)}
                sx={{ bgcolor: 'white', color: 'primary.main', '&:hover': { bgcolor: 'grey.100' } }}
              >
                Edit Profile
              </Button>
              <Button
                variant="outlined"
                startIcon={<Logout />}
                onClick={handleLogout}
                sx={{ borderColor: 'white', color: 'white', '&:hover': { borderColor: 'white', bgcolor: alpha('#fff', 0.1) } }}
              >
                Logout
              </Button>
            </Stack>
          </Stack>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ mt: 4 }}>
        {/* Trust Badges & Gamification Row */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} md={6}>
            <TrustBadges user={user} />
          </Grid>
          <Grid item xs={12} md={6}>
            <GamificationRewards userId={user.id} />
          </Grid>
        </Grid>

        {/* User Reviews Section */}
        <Box sx={{ mb: 4 }}>
          <UserReviews userId={user.id} userType="seller" />
        </Box>

        {/* Tabs */}
        <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
          <Tabs
            value={activeTab}
            onChange={(e, newValue) => setActiveTab(newValue)}
            variant={isMobile ? 'scrollable' : 'standard'}
            scrollButtons="auto"
          >
            <Tab icon={<Description />} label="My Listings" iconPosition="start" />
            <Tab icon={<Favorite />} label="Favorites" iconPosition="start" />
            <Tab icon={<Work />} label="Applications" iconPosition="start" />
            <Tab icon={<Chat />} label="Chats" iconPosition="start" />
            <Tab icon={<AttachMoney />} label="Pricing" iconPosition="start" onClick={() => navigate('/pricing')} />
          </Tabs>
        </Box>

        {/* Tab Content */}
        <Box sx={{ mt: 3 }}>
          {activeTab === 0 && renderListings()}
          {activeTab === 1 && renderFavorites()}
          {activeTab === 2 && renderApplications()}
          {activeTab === 3 && renderChats()}
        </Box>
      </Container>

      {/* Edit Profile Dialog */}
      <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Edit Profile</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              fullWidth
              label="Full Name"
              value={editForm.fullName || ''}
              onChange={(e) => setEditForm({ ...editForm, fullName: e.target.value })}
            />
            <TextField
              fullWidth
              label="Email"
              type="email"
              value={editForm.email || ''}
              onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
              InputProps={{
                startAdornment: <Email sx={{ mr: 1, color: 'text.secondary' }} />
              }}
            />
            <TextField
              fullWidth
              label="Phone"
              value={editForm.phoneNumber || ''}
              onChange={(e) => setEditForm({ ...editForm, phoneNumber: e.target.value })}
              InputProps={{
                startAdornment: <Phone sx={{ mr: 1, color: 'text.secondary' }} />
              }}
            />
            <TextField
              fullWidth
              label="Location"
              value={editForm.location || ''}
              onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
              InputProps={{
                startAdornment: <LocationOn sx={{ mr: 1, color: 'text.secondary' }} />
              }}
            />
            <TextField
              fullWidth
              label="Bio"
              multiline
              rows={3}
              value={editForm.bio || ''}
              onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
            />
            <TextField
              fullWidth
              label="Website"
              value={editForm.website || ''}
              onChange={(e) => setEditForm({ ...editForm, website: e.target.value })}
              InputProps={{
                startAdornment: <Language sx={{ mr: 1, color: 'text.secondary' }} />
              }}
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleSaveProfile} variant="contained">Save Changes</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
export default ProfilePage;