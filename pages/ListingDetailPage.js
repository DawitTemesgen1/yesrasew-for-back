import React, { useState, useEffect } from 'react';
import {
  Container, Typography, Box, Chip, Button, IconButton, TextField,
  Avatar, Divider, Grid, Card, useTheme, useMediaQuery, Stack, Paper,
  CircularProgress, Alert, Dialog, DialogTitle, DialogContent, DialogActions
} from '@mui/material';
import {
  ArrowBack, Favorite, FavoriteBorder, Share, LocationOn, CalendarToday,
  Phone, Chat, Security, Verified, KingBed, Bathtub, SquareFoot,
  Speed, LocalGasStation, Settings, Star, Send
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { alpha } from '@mui/material/styles';
import { useNavigate, useParams } from 'react-router-dom';
import apiService from '../services/api';
import toast from 'react-hot-toast';
import { formatDistanceToNow } from '../utils/dateUtils';

// Import Love Features
import PriceDropAlert from '../components/PriceDropAlert';
import UserReviews from '../components/UserReviews';
import TrustBadges from '../components/TrustBadges';
import LiveActivityIndicators from '../components/LiveActivityIndicators';
import QuickActionsToolbar from '../components/QuickActionsToolbar';
// SmartRecommendations removed for now
import WhatsAppShare from '../components/WhatsAppShare';

const ListingDetailPage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const { id } = useParams();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [showAllSpecs, setShowAllSpecs] = useState(false);
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState([]);
  const [showPhoneDialog, setShowPhoneDialog] = useState(false);

  useEffect(() => {
    const fetchListing = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await apiService.getListingById(id);
        setListing(response.listing || response);
        setIsFavorite(response.listing?.is_favorited || response.is_favorited || false);

        // Fetch comments
        try {
          const commentsData = await apiService.getListingComments(id);
          setComments(commentsData || []);
        } catch (e) {
        }

      } catch (err) {
        setError('Failed to load listing details');
      } finally {
        setLoading(false);
      }
    };

    fetchListing();
  }, [id]);

  const getDaysAgo = (date) => {
    if (!date) return '';
    const diff = Math.floor((new Date() - new Date(date)) / (1000 * 60 * 60 * 24));
    if (diff === 0) return 'Today';
    if (diff === 1) return 'Yesterday';
    return `${diff} days ago`;
  };

  const handleToggleFavorite = async () => {
    try {
      await apiService.toggleFavorite(id);
      setIsFavorite(!isFavorite);
      toast.success(isFavorite ? 'Removed from favorites' : 'Added to favorites');
    } catch (err) {
      toast.error('Failed to update favorite');
    }
  };

  const handleChatWithSeller = async () => {
    if (!listing?.author_id) {
      toast.error('Seller information not available');
      return;
    }
    try {
      await apiService.startConversation(listing.author_id);
      navigate('/chat');
    } catch (err) {
      toast.error('Failed to start chat');
    }
  };

  const handlePostComment = async () => {
    if (!comment.trim()) return;
    try {
      const newComment = await apiService.addListingComment(id, comment);
      setComments([...comments, newComment]);
      setComment('');
      toast.success('Comment posted');
    } catch (err) {
      toast.error('Failed to post comment');
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error || !listing) {
    return (
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Alert severity="error">{error || 'Listing not found'}</Alert>
        <Button onClick={() => navigate(-1)} sx={{ mt: 2 }}>Go Back</Button>
      </Container>
    );
  }

  const images = listing.images || (listing.image ? [listing.image] : ['https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=800']);
  const seller = listing.seller || { name: 'Unknown Seller', memberSince: 'N/A', rating: 0, reviews: 0, verified: false };
  const specs = listing.specs || {};

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', pb: isMobile ? 10 : 0 }}>
      {/* Quick Actions Toolbar */}
      <QuickActionsToolbar listing={listing} />
      
      {/* Image Gallery Header */}
      <Box sx={{ position: 'relative', height: 400, bgcolor: 'grey.900' }}>
        {/* Main Image */}
        <Box
          component="img"
          src={images[currentImageIndex]}
          alt={listing.title}
          sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />

        {/* Gradient Overlay */}
        <Box sx={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 100,
          background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)'
        }} />

        {/* Top Actions */}
        <Box sx={{ position: 'absolute', top: 16, left: 0, right: 0, px: 2, display: 'flex', justifyContent: 'space-between' }}>
          <IconButton
            onClick={() => navigate(-1)}
            sx={{
              bgcolor: alpha('#000', 0.3),
              color: 'white',
              backdropFilter: 'blur(10px)',
              '&:hover': { bgcolor: alpha('#000', 0.5) }
            }}
          >
            <ArrowBack />
          </IconButton>
          <Stack direction="row" spacing={1}>
            <IconButton
              onClick={handleToggleFavorite}
              sx={{
                bgcolor: alpha('#000', 0.3),
                color: 'white',
                backdropFilter: 'blur(10px)',
                '&:hover': { bgcolor: alpha('#000', 0.5) }
              }}
            >
              {isFavorite ? <Favorite sx={{ color: 'error.main' }} /> : <FavoriteBorder />}
            </IconButton>
            <IconButton
              sx={{
                bgcolor: alpha('#000', 0.3),
                color: 'white',
                backdropFilter: 'blur(10px)',
                '&:hover': { bgcolor: alpha('#000', 0.5) }
              }}
            >
              <Share />
            </IconButton>
          </Stack>
        </Box>

        {/* Image Counter */}
        {images.length > 1 && (
          <Chip
            label={`${currentImageIndex + 1} / ${images.length}`}
            size="small"
            sx={{
              position: 'absolute',
              top: 16,
              right: 16,
              bgcolor: alpha('#000', 0.6),
              color: 'white',
              fontWeight: 'bold'
            }}
          />
        )}

        {/* Thumbnail Gallery */}
        {images.length > 1 && (
          <Box sx={{
            position: 'absolute',
            bottom: 16,
            left: 0,
            right: 0,
            px: 2,
            display: 'flex',
            gap: 1.5,
            overflowX: 'auto',
            '&::-webkit-scrollbar': { display: 'none' }
          }}>
            {images.map((img, idx) => (
              <Box
                key={idx}
                onClick={() => setCurrentImageIndex(idx)}
                sx={{
                  width: 60,
                  height: 60,
                  borderRadius: 2,
                  overflow: 'hidden',
                  cursor: 'pointer',
                  border: currentImageIndex === idx ? `2px solid ${theme.palette.primary.main}` : `1px solid ${alpha('#fff', 0.5)}`,
                  boxShadow: currentImageIndex === idx ? `0 2px 8px ${alpha(theme.palette.primary.main, 0.3)}` : 'none',
                  flexShrink: 0
                }}
              >
                <Box component="img" src={img} alt={`Thumbnail ${idx + 1}`} sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </Box>
            ))}
          </Box>
        )}
      </Box>

      <Container maxWidth="lg" sx={{ mt: -6, position: 'relative', zIndex: 1 }}>
        {/* Main Info Card */}
        <Card sx={{ p: 3, borderRadius: 4, mb: 2, boxShadow: 3 }}>
          <Stack direction="row" spacing={1} mb={2} flexWrap="wrap" useFlexGap>
            <Chip
              label={(listing.type || 'For Sale').toUpperCase()}
              size="small"
              sx={{
                bgcolor: alpha(theme.palette.primary.main, 0.1),
                color: 'primary.main',
                fontWeight: 'bold'
              }}
            />
            <Chip
              label={listing.category || listing.category_name}
              size="small"
              sx={{
                bgcolor: alpha(theme.palette.secondary.main, 0.1),
                color: 'text.primary',
                fontWeight: 'bold'
              }}
            />
            <Typography variant="caption" color="text.secondary" sx={{ ml: 'auto !important', display: 'flex', alignItems: 'center' }}>
              Posted {getDaysAgo(listing.created_at || listing.createdAt)}
            </Typography>
          </Stack>

          <Typography variant="h4" fontWeight="bold" gutterBottom sx={{ fontSize: isMobile ? '1.5rem' : '2rem' }}>
            {listing.title}
          </Typography>

          <Stack direction="row" spacing={0.75} alignItems="center" mb={2}>
            <LocationOn sx={{ fontSize: 18, color: 'text.secondary' }} />
            <Typography variant="body1" color="text.secondary">
              {listing.location}
            </Typography>
          </Stack>

          <Typography variant="h3" color="primary.main" fontWeight="bold" sx={{ fontSize: isMobile ? '1.75rem' : '2.25rem' }}>
            ETB {listing.price}
          </Typography>

          {/* Live Activity Indicators */}
          <LiveActivityIndicators listing={listing} />
        </Card>

        {/* Quick Stats */}
        {(specs.bedrooms || specs.bathrooms || specs.area || specs.areaSqft) && (
          <Box sx={{ mb: 2, overflowX: 'auto', '&::-webkit-scrollbar': { display: 'none' } }}>
            <Stack direction="row" spacing={1.5} sx={{ minWidth: 'max-content' }}>
              {specs.bedrooms && (
                <Card sx={{ p: 2, minWidth: 100, textAlign: 'center' }}>
                  <KingBed sx={{ fontSize: 28, color: 'secondary.main', mb: 1 }} />
                  <Typography variant="caption" color="text.secondary" display="block">Bedrooms</Typography>
                  <Typography variant="body2" fontWeight="bold">{specs.bedrooms}</Typography>
                </Card>
              )}
              {specs.bathrooms && (
                <Card sx={{ p: 2, minWidth: 100, textAlign: 'center' }}>
                  <Bathtub sx={{ fontSize: 28, color: 'secondary.main', mb: 1 }} />
                  <Typography variant="caption" color="text.secondary" display="block">Bathrooms</Typography>
                  <Typography variant="body2" fontWeight="bold">{specs.bathrooms}</Typography>
                </Card>
              )}
              {(specs.area || specs.areaSqft) && (
                <Card sx={{ p: 2, minWidth: 100, textAlign: 'center' }}>
                  <SquareFoot sx={{ fontSize: 28, color: 'secondary.main', mb: 1 }} />
                  <Typography variant="caption" color="text.secondary" display="block">Area</Typography>
                  <Typography variant="body2" fontWeight="bold">{specs.area || specs.areaSqft} Sq Ft</Typography>
                </Card>
              )}
            </Stack>
          </Box>
        )}

        {/* Specifications */}
        {Object.keys(specs).length > 0 && (
          <Card sx={{ p: 3, borderRadius: 4, mb: 2 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
              <Typography variant="h6" fontWeight="bold">Specifications</Typography>
              <Button size="small" onClick={() => setShowAllSpecs(!showAllSpecs)}>
                {showAllSpecs ? 'Show Less' : 'Show All'}
              </Button>
            </Stack>
            <Grid container spacing={1.5}>
              {Object.entries(specs).slice(0, showAllSpecs ? undefined : 6).map(([key, value]) => (
                <Grid item xs={6} key={key}>
                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="body2" color="text.secondary" sx={{ textTransform: 'capitalize' }}>
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </Typography>
                    <Typography variant="body2" fontWeight="600">{value}</Typography>
                  </Stack>
                </Grid>
              ))}
            </Grid>
          </Card>
        )}

        {/* Trust Badges & Price Alert */}
        <Grid container spacing={2} sx={{ mb: 2 }}>
          <Grid item xs={12} md={6}>
            <TrustBadges user={seller} />
          </Grid>
          <Grid item xs={12} md={6}>
            <PriceDropAlert listing={listing} />
          </Grid>
        </Grid>

        {/* Description */}
        <Card sx={{ p: 3, borderRadius: 4, mb: 2 }}>
          <Typography variant="h6" fontWeight="bold" gutterBottom>Description</Typography>
          <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8 }}>
            {listing.description}
          </Typography>
        </Card>

        {/* Seller Info */}
        <Card sx={{ p: 3, borderRadius: 4, mb: 2 }}>
          <Stack direction="row" spacing={2} alignItems="center" mb={2}>
            <Avatar sx={{ width: 60, height: 60, bgcolor: 'primary.main', fontSize: '1.5rem' }}>
              {seller.name?.[0] || 'U'}
            </Avatar>
            <Box flex={1}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Typography variant="h6" fontWeight="bold">{seller.name}</Typography>
                {seller.verified && <Verified sx={{ fontSize: 18, color: 'primary.main' }} />}
              </Stack>
              <Typography variant="body2" color="text.secondary">
                Member since {seller.memberSince}
              </Typography>
              <Stack direction="row" spacing={0.5} alignItems="center" mt={0.5}>
                <Star sx={{ fontSize: 16, color: 'warning.main' }} />
                <Typography variant="body2" color="text.secondary">
                  {seller.rating} ({seller.reviews} reviews)
                </Typography>
              </Stack>
            </Box>
            <Button variant="outlined" size="small" sx={{ borderRadius: 5 }}>View Profile</Button>
          </Stack>

          <Divider sx={{ my: 2 }} />

          {/* Safety Tip */}
          <Paper sx={{
            p: 2,
            bgcolor: alpha(theme.palette.warning.main, 0.1),
            border: `1px solid ${alpha(theme.palette.warning.main, 0.3)}`,
            borderRadius: 3
          }}>
            <Stack direction="row" spacing={1.5}>
              <Security sx={{ color: 'warning.main', fontSize: 24 }} />
              <Box>
                <Typography variant="subtitle2" fontWeight="bold" gutterBottom>Safety Tips</Typography>
                <Typography variant="caption" color="text.secondary" display="block">
                  • Meet in a safe public place
                </Typography>
                <Typography variant="caption" color="text.secondary" display="block">
                  • Check the item before you buy
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  • Never pay in advance
                </Typography>
              </Box>
            </Stack>
          </Paper>
        </Card>

        {/* Comments Section */}
        <Card sx={{ p: 3, borderRadius: 4, mb: 2 }}>
          <Typography variant="h6" fontWeight="bold" gutterBottom>Comments</Typography>
          <Box sx={{ mb: 3 }}>
            {comments.length === 0 ? (
              <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 2 }}>
                No comments yet. Be the first to comment!
              </Typography>
            ) : (
              <Stack spacing={2}>
                {comments.map((c, i) => (
                  <Paper key={i} sx={{ p: 2, bgcolor: 'background.default' }}>
                    <Stack direction="row" spacing={2}>
                      <Avatar src={c.user?.avatar} sx={{ width: 32, height: 32 }}>{c.user?.name?.[0]}</Avatar>
                      <Box>
                        <Typography variant="subtitle2" fontWeight="bold">{c.user?.name}</Typography>
                        <Typography variant="body2">{c.content || c.comment}</Typography>
                        <Typography variant="caption" color="text.secondary">
                          {c.created_at ? formatDistanceToNow(new Date(c.created_at), { addSuffix: true }) : ''}
                        </Typography>
                      </Box>
                    </Stack>
                  </Paper>
                ))}
              </Stack>
            )}
          </Box>
          <Stack direction="row" spacing={2}>
            <TextField
              fullWidth
              multiline
              rows={2}
              placeholder="Add a comment..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
            <Button variant="contained" disabled={!comment.trim()} onClick={handlePostComment} sx={{ alignSelf: 'flex-end' }}>
              Post
            </Button>
          </Stack>
        </Card>

        {/* User Reviews */}
        <UserReviews userId={listing.author_id || seller.id} userType="seller" />

      </Container>

      {/* Bottom Action Bar */}
      <Paper
        elevation={8}
        sx={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          p: 2,
          borderTop: `1px solid ${theme.palette.divider}`,
          zIndex: 1000
        }}
      >
        <Container maxWidth="lg">
          <Stack direction="row" spacing={2}>
            <Button
              variant="outlined"
              startIcon={<Phone />}
              fullWidth
              sx={{ borderRadius: 3, py: 1.5 }}
              onClick={() => setShowPhoneDialog(true)}
            >
              Call Seller
            </Button>
            <Button
              variant="contained"
              startIcon={<Chat />}
              fullWidth
              sx={{ borderRadius: 3, py: 1.5 }}
              onClick={handleChatWithSeller}
            >
              Chat with Seller
            </Button>
          </Stack>
        </Container>
      </Paper>

      {/* Phone Number Dialog */}
      <Dialog open={showPhoneDialog} onClose={() => setShowPhoneDialog(false)}>
        <DialogTitle>Seller Contact</DialogTitle>
        <DialogContent>
          <Typography variant="h6" align="center" sx={{ my: 2 }}>
            {listing.phone || seller.phone || 'Phone number not available'}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowPhoneDialog(false)}>Close</Button>
          <Button variant="contained" href={`tel:${listing.phone || seller.phone}`} disabled={!listing.phone && !seller.phone}>
            Call Now
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ListingDetailPage;
