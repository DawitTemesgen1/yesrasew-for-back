import React, { useState, useEffect } from 'react';
import {
  Container, Grid, Card, Typography, Box, Chip, Button, TextField,
  InputAdornment, IconButton, useTheme, useMediaQuery, Stack,
  CircularProgress, Alert
} from '@mui/material';
import {
  Search, Clear, VerifiedUser, GridView, Architecture,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { alpha } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';
import apiService from '../services/api';

// Import Love Features
import SmartSearch from '../components/SmartSearch';
import LiveActivityIndicators from '../components/LiveActivityIndicators';
// SavedSearches removed for now

const TendersPage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [tenders, setTenders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch tenders from backend
  useEffect(() => {
    const fetchTenders = async () => {
      try {
        setLoading(true);
        const params = {
          category: 'tenders',
          type: selectedCategory !== 'All' ? selectedCategory : undefined,
          search: searchQuery || undefined
        };
        const response = await apiService.getListings(params);
        setTenders(response.listings || response || []);
      } catch (err) {
        setError('Failed to load tenders');
      } finally {
        setLoading(false);
      }
    };

    fetchTenders();
  }, [selectedCategory, searchQuery]);

  const getDaysAgo = (date) => {
    const diff = Math.floor((new Date() - new Date(date)) / (1000 * 60 * 60 * 24));
    if (diff === 0) return 'Just now';
    if (diff === 1) return '1 day ago';
    return `${diff} days ago`;
  };

  // Handle loading and error states
  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Alert severity="error">{error}</Alert>
      </Container>
    );
  }

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', pb: isMobile ? 10 : 0 }}>
      {/* Hero Section */}
      <Box sx={{
        height: isMobile ? 600 : 650,
        position: 'relative',
        backgroundImage: 'url(https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1080)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0.4), transparent)',
        }
      }}>
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <Typography variant={isMobile ? "h2" : "h1"} sx={{
              fontFamily: 'Playfair Display, serif',
              fontWeight: 700,
              mb: 1,
              color: theme.palette.secondary.main,
              fontSize: isMobile ? '3.25rem' : '4.5rem'
            }}>
              Tenders
            </Typography>
            <Typography variant={isMobile ? "h5" : "h4"} sx={{
              fontFamily: 'Playfair Display, serif',
              fontStyle: 'italic',
              mb: 3,
              opacity: 0.7
            }}>
              Government & Private Sector
            </Typography>
            <Typography variant={isMobile ? "body1" : "h6"} sx={{
              mb: 4,
              maxWidth: 600,
              mx: 'auto',
              opacity: 0.8,
              lineHeight: 1.6
            }}>
              Discover verified tender opportunities from government and private organizations across Ethiopia
            </Typography>

            <Box sx={{ maxWidth: 600, mx: 'auto' }}>
              <SmartSearch 
                onSearch={(query) => setSearchQuery(query)}
                placeholder="Search tenders..."
              />
            </Box>
          </motion.div>
        </Container>
      </Box>

      {/* Categories */}
      <Box sx={{ bgcolor: 'background.default', pt: 3, pb: 1 }}>
        <Box sx={{
          overflowX: 'auto',
          px: 3,
          '&::-webkit-scrollbar': { display: 'none' },
          msOverflowStyle: 'none',
          scrollbarWidth: 'none'
        }}>
          <Stack direction="row" spacing={1.5} sx={{ minWidth: 'max-content' }}>
            {['All', 'Construction', 'Technology', 'Healthcare', 'Energy', 'Education', 'Logistics', 'Agriculture'].map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <Chip
                  key={category}
                  label={category}
                  onClick={() => setSelectedCategory(category)}
                  sx={{
                    bgcolor: isSelected ? 'primary.main' : 'background.paper',
                    color: isSelected ? 'primary.contrastText' : 'text.primary',
                    borderRadius: '25px',
                    px: 2,
                    py: 2.8,
                    border: isSelected ? 'none' : `1px solid ${theme.palette.divider}`,
                    fontWeight: 500,
                    fontSize: '0.8125rem',
                    boxShadow: isSelected ? `0 4px 8px ${alpha(theme.palette.primary.main, 0.3)}` : 'none',
                    '&:hover': {
                      bgcolor: isSelected ? 'primary.dark' : alpha(theme.palette.text.primary, 0.04)
                    }
                  }}
                />
              );
            })}
          </Stack>
        </Box>
      </Box>

      {/* Header */}
      <Container maxWidth="lg" sx={{ mt: 3, mb: 2 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
          <Box>
            <Typography variant="h5" fontWeight="bold" gutterBottom>
              Active Tenders
            </Typography>
            <Box sx={{ width: 40, height: 3, bgcolor: 'primary.main', borderRadius: 1 }} />
          </Box>
          <Box sx={{ textAlign: 'right' }}>
            <Typography variant="body2" color="text.secondary" fontWeight={500}>
              {tenders.length} Results
            </Typography>
            <Typography variant="caption" color="primary.main" fontWeight={600}>
              Gov't & Private
            </Typography>
          </Box>
        </Stack>
      </Container>

      {/* Tenders Grid */}
      <Container maxWidth="lg" sx={{ pb: 4 }}>
        <Grid container spacing={2.5}>
          {tenders.map((tender, index) => (
            <Grid item xs={12} sm={6} lg={4} key={tender.id}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
              >
              <Card
                onClick={() => navigate(`/listings/${tender.id}`)}
                sx={{
                  borderRadius: 4,
                  overflow: 'hidden',
                  cursor: 'pointer',
                  border: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: `0 12px 40px ${alpha(theme.palette.common.black, 0.1)}`
                  }
                }}
              >
                {/* Image */}
                <Box sx={{ position: 'relative', height: 140 }}>
                  <Box
                    component="img"
                    src={tender.images?.[0] || tender.image || 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=500'}
                    alt={tender.title}
                    sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  {/* Verified Badge */}
                  <Box sx={{
                    position: 'absolute',
                    top: 12,
                    left: 12,
                    bgcolor: 'primary.main',
                    borderRadius: 1.5,
                    px: 1,
                    py: 0.5,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 0.5
                  }}>
                    <VerifiedUser sx={{ fontSize: 12, color: 'white' }} />
                    <Typography variant="caption" sx={{ color: 'white', fontWeight: 600, fontSize: '0.625rem' }}>
                      Verified
                    </Typography>
                  </Box>
                  {/* Days Ago */}
                  <Box sx={{
                    position: 'absolute',
                    bottom: 12,
                    left: 12,
                    bgcolor: alpha('#000', 0.7),
                    borderRadius: 1.5,
                    px: 1,
                    py: 0.5
                  }}>
                    <Typography variant="caption" sx={{ color: 'white', fontWeight: 600, fontSize: '0.625rem' }}>
                      {getDaysAgo(tender.created_at)}
                    </Typography>
                  </Box>
                </Box>

                {/* Content */}
                <Box sx={{ p: 2 }}>
                  <Typography variant="caption" sx={{
                    color: 'text.secondary',
                    fontWeight: 600,
                    letterSpacing: 1,
                    fontSize: '0.625rem'
                  }}>
                    {(tender.type || tender.category || 'General').toUpperCase()}
                  </Typography>
                  <Typography variant="h6" sx={{
                    fontWeight: 'bold',
                    mt: 0.75,
                    mb: 1.5,
                    lineHeight: 1.3,
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    minHeight: 48
                  }}>
                    {tender.title}
                  </Typography>

                  <Stack direction="row" justifyContent="space-between" alignItems="flex-end">
                    <Box>
                      <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.625rem' }}>
                        Est. Budget
                      </Typography>
                      <Typography variant="body2" fontWeight="bold" color="#27AE60">
                        {tender.price ? `ETB ${tender.price.toLocaleString()}` : 'Tender'}
                      </Typography>
                    </Box>
                    <Button
                      variant="contained"
                      size="small"
                      sx={{
                        borderRadius: 2,
                        px: 2,
                        py: 1,
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        background: 'linear-gradient(135deg, #D4AF37, #B8860B)',
                        boxShadow: `0 4px 8px ${alpha('#D4AF37', 0.3)}`,
                        '&:hover': {
                          background: 'linear-gradient(135deg, #B8860B, #D4AF37)',
                        }
                      }}
                    >
                      Bid Now
                    </Button>
                  </Stack>
                </Box>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </Container>
  </Box>
);
};

export default TendersPage;