import React, { useState, useEffect } from 'react';
import {
  Container, Typography, Box, Grid, Card, CardContent,
  TextField, Chip, Button, InputAdornment,
  useTheme, useMediaQuery, Stack, Divider, Paper,
  CircularProgress, Alert
} from '@mui/material';
import {
  Search, Bed, Bathtub, SquareFoot, LocationOn
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { alpha } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';
import apiService from '../services/api';

// Import Love Features
import SmartSearch from '../components/SmartSearch';
import PriceDropAlert from '../components/PriceDropAlert';
import UserReviews from '../components/UserReviews';
import TrustBadges from '../components/TrustBadges';
import LiveActivityIndicators from '../components/LiveActivityIndicators';

const HomesPage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedListingType, setSelectedListingType] = useState('sell');
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        setLoading(true);
        setError(null);
        const params = {
          category: 'homes',
          type: selectedListingType === 'sell' ? 'For Sale' : 'For Rent',
          search: searchQuery || undefined
        };
        const response = await apiService.getListings(params);
        setProperties(response.listings || response || []);
      } catch (err) {
        setError('Failed to load properties');
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, [selectedListingType, searchQuery]);

  const handlePropertyClick = (propertyId) => {
    navigate(`/listings/${propertyId}`);
  };

  const getDaysAgo = (date) => {
    if (!date) return '';
    const difference = Date.now() - new Date(date).getTime();
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor(difference / (1000 * 60 * 60));

    if (days > 0) return `${days} days ago`;
    if (hours > 0) return `${hours} hours ago`;
    return 'Just now';
  };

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
    <Box sx={{
      bgcolor: 'background.default',
      minHeight: '100vh',
      pb: isMobile ? 10 : 0
    }}>
      {/* Hero Section */}
      <Box sx={{
        height: { xs: 500, md: 600 },
        position: 'relative',
        backgroundImage: 'url(https://images.unsplash.com/photo-1618220252344-8ec99ec624b1?q=80&w=1080)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0.4), transparent)',
        }
      }}>
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Typography
              variant={isMobile ? "h2" : "h1"}
              sx={{
                fontFamily: 'Playfair Display, serif',
                fontWeight: 700,
                mb: 1,
                color: theme.palette.secondary.main
              }}
            >
              Find Your Dream Home
            </Typography>
            <Typography
              variant={isMobile ? "h4" : "h3"}
              sx={{
                fontFamily: 'Playfair Display, serif',
                fontStyle: 'italic',
                mb: 3,
                opacity: 0.9
              }}
            >
              Quality Living Spaces
            </Typography>

            {/* Search Section */}
            <Box sx={{ maxWidth: 600, mx: 'auto' }}>
              <Paper
                sx={{
                  p: 1.5,
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: 3,
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                }}
              >
                <SmartSearch 
                  onSearch={(query) => setSearchQuery(query)}
                  placeholder="Search for your dream home..."
                />

                {/* Buy/Rent Toggle */}
                <Box
                  sx={{
                    display: 'flex',
                    backgroundColor: 'rgba(0, 0, 0, 0.2)',
                    borderRadius: 2,
                    overflow: 'hidden',
                  }}
                >
                  <Button
                    fullWidth
                    onClick={() => setSelectedListingType('sell')}
                    sx={{
                      py: 1.5,
                      backgroundColor: selectedListingType === 'sell' ? theme.palette.primary.main : 'transparent',
                      color: selectedListingType === 'sell' ? theme.palette.primary.contrastText : 'white',
                      borderRadius: 0,
                      textTransform: 'none',
                      fontWeight: 600,
                      '&:hover': {
                        backgroundColor: selectedListingType === 'sell' ? theme.palette.primary.dark : 'rgba(255, 255, 255, 0.1)',
                      },
                    }}
                  >
                    Buy
                  </Button>
                  <Divider orientation="vertical" flexItem sx={{ borderColor: 'rgba(255,255,255,0.2)' }} />
                  <Button
                    fullWidth
                    onClick={() => setSelectedListingType('rent')}
                    sx={{
                      py: 1.5,
                      backgroundColor: selectedListingType === 'rent' ? theme.palette.primary.main : 'transparent',
                      color: selectedListingType === 'rent' ? theme.palette.primary.contrastText : 'white',
                      borderRadius: 0,
                      textTransform: 'none',
                      fontWeight: 600,
                      '&:hover': {
                        backgroundColor: selectedListingType === 'rent' ? theme.palette.primary.dark : 'rgba(255, 255, 255, 0.1)',
                      },
                    }}
                  >
                    Rent
                  </Button>
                </Box>
              </Paper>
            </Box>
          </motion.div>
        </Container>
      </Box>

      {/* Featured Properties */}
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant={isMobile ? "h5" : "h4"} fontWeight="bold" color="text.primary">
            Featured Properties
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {properties.length} properties found
          </Typography>
        </Box>

        {properties.length === 0 ? (
          <Typography variant="body1" color="text.secondary" textAlign="center" sx={{ py: 4 }}>
            No properties found
          </Typography>
        ) : (
          <Grid container spacing={{ xs: 2, md: 3 }}>
            {properties.map((property, index) => (
              <Grid item xs={12} md={6} key={property.id}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  viewport={{ once: true }}
                >
                  <Card
                    onClick={() => handlePropertyClick(property.id)}
                    sx={{
                      height: { xs: 280, md: 320 },
                      cursor: 'pointer',
                      borderRadius: 3,
                      overflow: 'hidden',
                      transition: 'all 0.3s ease',
                      border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                      '&:hover': {
                        transform: 'translateY(-8px)',
                        boxShadow: `0 12px 40px ${alpha(theme.palette.primary.main, 0.15)}`,
                        borderColor: theme.palette.primary.main,
                      },
                    }}
                  >
                    {/* Property Image */}
                    <Box sx={{ position: 'relative', height: { xs: 180, md: 200 } }}>
                      {(property.image || property.images?.[0]) && (
                        <Box
                          component="img"
                          src={property.image || property.images?.[0]}
                          alt={property.title}
                          sx={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                          }}
                        />
                      )}

                      {/* Badges */}
                      <Box sx={{ position: 'absolute', top: 12, left: 12 }}>
                        <Chip
                          label={property.type}
                          size="small"
                          sx={{
                            backgroundColor: theme.palette.background.paper,
                            color: theme.palette.text.primary,
                            fontSize: '0.7rem',
                            fontWeight: 600,
                            borderRadius: '12px',
                          }}
                        />
                      </Box>

                      <Box sx={{ position: 'absolute', top: 12, right: 12 }}>
                        <Chip
                          label={getDaysAgo(property.created_at || property.createdAt)}
                          size="small"
                          sx={{
                            backgroundColor: 'rgba(0,0,0,0.7)',
                            color: 'white',
                            fontSize: '0.65rem',
                            fontWeight: 600,
                            borderRadius: '12px',
                          }}
                        />
                      </Box>

                      <Box sx={{ position: 'absolute', bottom: 12, right: 12 }}>
                        <Chip
                          label={`ETB ${property.price}`}
                          size="small"
                          sx={{
                            backgroundColor: theme.palette.primary.main,
                            color: theme.palette.primary.contrastText,
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            borderRadius: '12px',
                          }}
                        />
                      </Box>
                    </Box>

                    {/* Property Details */}
                    <CardContent sx={{ p: 2 }}>
                      <Typography
                        variant="h6"
                        fontWeight="bold"
                        sx={{
                          mb: 1,
                          display: '-webkit-box',
                          WebkitLineClamp: 1,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}
                      >
                        {property.title}
                      </Typography>

                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
                        <LocationOn sx={{ fontSize: 16, mr: 0.5, color: 'text.secondary' }} />
                        <Typography variant="body2" color="text.secondary" noWrap>
                          {property.location}
                        </Typography>
                      </Box>

                      <Divider sx={{ my: 1.5 }} />

                      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <Bed sx={{ fontSize: 16, mr: 0.5, color: 'primary.main' }} />
                          <Typography variant="body2" fontWeight="500">
                            {property.bedrooms || 0} Beds
                          </Typography>
                        </Box>

                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <Bathtub sx={{ fontSize: 16, mr: 0.5, color: 'primary.main' }} />
                          <Typography variant="body2" fontWeight="500">
                            {property.bathrooms || 0} Baths
                          </Typography>
                        </Box>

                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <SquareFoot sx={{ fontSize: 16, mr: 0.5, color: 'primary.main' }} />
                          <Typography variant="body2" fontWeight="500">
                            {property.areaSqft || 0} sqft
                          </Typography>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </Box>
  );
};
export default HomesPage;