import React, { useState, useEffect } from 'react';
import {
  Container, Grid, Card, Typography, Box, Chip, TextField,
  InputAdornment, useTheme, useMediaQuery, Stack, Divider,
  CircularProgress, Alert
} from '@mui/material';
import {
  Search, DirectionsCar, LocationOn, Speed, LocalGasStation, CalendarToday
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

const CAR_BRANDS = ['All Brands', 'Toyota', 'Hyundai', 'Nissan', 'Mitsubishi', 'Honda', 'Mercedes', 'BMW', 'Ford'];

const CarsPage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isDesktop = useMediaQuery(theme.breakpoints.up('lg'));
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('All Brands');
  const [listingType, setListingType] = useState('For Sale');
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCars = async () => {
      try {
        setLoading(true);
        setError(null);
        const params = {
          category: 'cars',
          type: listingType,
          brand: selectedBrand !== 'All Brands' ? selectedBrand : undefined,
          search: searchQuery || undefined
        };
        const response = await apiService.getListings(params);
        setCars(response.listings || response || []);
      } catch (err) {
        setError('Failed to load cars');
      } finally {
        setLoading(false);
      }
    };

    fetchCars();
  }, [listingType, selectedBrand, searchQuery]);

  const getDaysAgo = (date) => {
    const diff = Math.floor((new Date() - new Date(date)) / (1000 * 60 * 60 * 24));
    if (diff === 0) return 'Just now';
    if (diff < 1) {
      const hours = Math.floor((new Date() - new Date(date)) / (1000 * 60 * 60));
      return `${hours}h ago`;
    }
    return `${diff}d ago`;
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
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', pb: isMobile ? 10 : 0 }}>
      {/* Hero Section */}
      <Box sx={{
        height: isMobile ? 600 : 650,
        position: 'relative',
        backgroundImage: 'url(https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1080)',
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
              Cars
            </Typography>
            <Typography variant={isMobile ? "h5" : "h4"} sx={{
              fontFamily: 'Playfair Display, serif',
              fontStyle: 'italic',
              mb: 3,
              opacity: 0.7
            }}>
              Buy & Rent Vehicles
            </Typography>
            <Typography variant={isMobile ? "body1" : "h6"} sx={{
              mb: 4,
              maxWidth: 600,
              mx: 'auto',
              opacity: 0.8,
              lineHeight: 1.6
            }}>
              Find your perfect car from our extensive collection of new and used vehicles
            </Typography>

            {/* Smart Search Box with Filters */}
            <Box sx={{
              maxWidth: 600,
              mx: 'auto',
              bgcolor: alpha(theme.palette.background.paper, 0.1),
              backdropFilter: 'blur(10px)',
              borderRadius: 4,
              p: 1.5
            }}>
              <SmartSearch 
                onSearch={(query) => setSearchQuery(query)}
                placeholder="Search cars by brand, model, or keyword..."
              />

              {/* For Sale / For Rent Toggle */}
              <Box sx={{
                bgcolor: alpha('#000', 0.2),
                borderRadius: 3,
                p: 0.5,
                display: 'flex'
              }}>
                {['For Sale', 'For Rent'].map((type) => (
                  <Box
                    key={type}
                    onClick={() => setListingType(type)}
                    sx={{
                      flex: 1,
                      py: 1.5,
                      textAlign: 'center',
                      borderRadius: 2.5,
                      cursor: 'pointer',
                      bgcolor: listingType === type ? 'primary.main' : 'transparent',
                      transition: 'all 0.2s',
                      '&:hover': {
                        bgcolor: listingType === type ? 'primary.dark' : alpha('#fff', 0.1)
                      }
                    }}
                  >
                    <Typography variant="body2" sx={{
                      fontWeight: 600,
                      color: listingType === type ? 'primary.contrastText' : 'white',
                      fontSize: '0.9375rem'
                    }}>
                      {type}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          </motion.div>
        </Container>
      </Box>

      {/* Brand Filters */}
      <Container maxWidth="lg" sx={{ mt: 3, mb: 2 }}>
        <Typography variant="body1" fontWeight="bold" mb={1.5}>
          Popular Brands
        </Typography>
        <Box sx={{
          overflowX: 'auto',
          '&::-webkit-scrollbar': { display: 'none' },
          msOverflowStyle: 'none',
          scrollbarWidth: 'none'
        }}>
          <Stack direction="row" spacing={1.25} sx={{ minWidth: 'max-content' }}>
            {CAR_BRANDS.map((brand) => {
              const isSelected = selectedBrand === brand;
              return (
                <Chip
                  key={brand}
                  label={brand}
                  onClick={() => setSelectedBrand(brand)}
                  sx={{
                    bgcolor: isSelected ? 'primary.main' : 'background.paper',
                    color: isSelected ? 'primary.contrastText' : 'text.primary',
                    borderRadius: '20px',
                    px: 2,
                    py: 2.8,
                    border: isSelected ? 'none' : `1px solid ${alpha(theme.palette.divider, 0.5)} `,
                    fontWeight: isSelected ? 600 : 'normal',
                    '&:hover': {
                      bgcolor: isSelected ? 'primary.dark' : alpha(theme.palette.text.primary, 0.04)
                    }
                  }}
                />
              );
            })}
          </Stack>
        </Box>
      </Container>

      {/* Cars Grid */}
      <Container maxWidth="lg" sx={{ pb: 4 }}>
        <Grid container spacing={3}>
          {cars.map((car, index) => (
            <Grid item xs={12} sm={6} lg={4} key={car.id}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
              >
                <Card
                  onClick={() => navigate(`/listings/${car.id}`)}
                  sx={{
                    borderRadius: 4,
                    overflow: 'hidden',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: 4
                    }
                  }}
                >
                  <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                    {/* Image Section - 60% */}
                    <Box sx={{ position: 'relative', height: 200 }}>
                      <Box
                        component="img"
                        src={car.image || car.images?.[0] || 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=500'}
                        alt={car.title}
                        sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                      {/* Type Badge - Top Left */}
                      <Box sx={{
                        position: 'absolute',
                        top: 12,
                        left: 12,
                        bgcolor: theme.palette.background.paper,
                        borderRadius: '20px',
                        px: 1.5,
                        py: 0.75
                      }}>
                        <Typography variant="caption" sx={{ fontWeight: 700, fontSize: '0.6875rem' }}>
                          {car.type}
                        </Typography>
                      </Box>
                      {/* Days Ago Badge - Top Right */}
                      <Box sx={{
                        position: 'absolute',
                        top: 12,
                        right: 12,
                        bgcolor: alpha('#000', 0.7),
                        borderRadius: '20px',
                        px: 1.5,
                        py: 0.75
                      }}>
                        <Typography variant="caption" sx={{ color: 'white', fontWeight: 600, fontSize: '0.625rem' }}>
                          {getDaysAgo(car.created_at || car.createdAt)}
                        </Typography>
                      </Box>
                      {/* Price Badge - Bottom Right */}
                      <Box sx={{
                        position: 'absolute',
                        bottom: 12,
                        right: 12,
                        bgcolor: 'primary.main',
                        borderRadius: '20px',
                        px: 1.5,
                        py: 0.75
                      }}>
                        <Typography variant="caption" sx={{ color: 'white', fontWeight: 'bold', fontSize: '0.8125rem' }}>
                          ETB {car.price}
                        </Typography>
                      </Box>
                      {/* Live Activity Indicators */}
                      <LiveActivityIndicators listing={car} compact />
                    </Box>

                    {/* Content Section - 40% */}
                    <Box sx={{ p: 2 }}>
                      <Typography variant="h6" sx={{
                        fontFamily: 'Playfair Display, serif',
                        fontWeight: 'bold',
                        fontSize: '1.125rem',
                        mb: 1,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap'
                      }}>
                        {car.title}
                      </Typography>

                      <Stack direction="row" spacing={0.5} alignItems="center" mb={1}>
                        <LocationOn sx={{ fontSize: 14, color: alpha(theme.palette.text.primary, 0.6) }} />
                        <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem' }} noWrap>
                          {car.location}
                        </Typography>
                      </Stack>

                      <Divider sx={{ my: 1 }} />

                      {/* Specs */}
                      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                        <Stack direction="row" spacing={0.75} alignItems="center">
                          <Speed sx={{ fontSize: 14, color: 'primary.main' }} />
                          <Typography variant="caption" color="text.secondary" fontWeight={500} sx={{ fontSize: '0.75rem' }}>
                            {car.transmission || 'N/A'}
                          </Typography>
                        </Stack>
                        <Stack direction="row" spacing={0.75} alignItems="center">
                          <LocalGasStation sx={{ fontSize: 14, color: 'primary.main' }} />
                          <Typography variant="caption" color="text.secondary" fontWeight={500} sx={{ fontSize: '0.75rem' }}>
                            {car.fuel || 'N/A'}
                          </Typography>
                        </Stack>
                        <Stack direction="row" spacing={0.75} alignItems="center">
                          <CalendarToday sx={{ fontSize: 14, color: 'primary.main' }} />
                          <Typography variant="caption" color="text.secondary" fontWeight={500} sx={{ fontSize: '0.75rem' }}>
                            {car.year || 'N/A'}
                          </Typography>
                        </Stack>
                      </Stack>
                    </Box>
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

export default CarsPage;