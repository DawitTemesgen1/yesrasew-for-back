import React, { useState, useEffect } from 'react';
import {
  Container, Typography, TextField, Button, Box, Grid, Card, CardContent,
  Chip, IconButton, Pagination, InputAdornment, FormControl, InputLabel,
  Select, MenuItem, Stack, Divider, Skeleton, useTheme, alpha, useMediaQuery
} from '@mui/material';
import {
  Search, Clear, GridView, ViewList, Favorite, FavoriteBorder,
  LocationOn, CalendarToday, Speed, LocalGasStation, Bed, Bathtub, SquareFoot
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import apiService from '../services/api';

// Import Love Features
import SmartSearch from '../components/SmartSearch';
import LiveActivityIndicators from '../components/LiveActivityIndicators';

const SORT_OPTIONS = ['Newest', 'Price: Low to High', 'Price: High to Low', 'Most Popular'];

const ListingsPage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('Newest');
  const [viewMode, setViewMode] = useState('grid');
  const [favorites, setFavorites] = useState([]);
  const [page, setPage] = useState(1);
  const [listings, setListings] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalPages, setTotalPages] = useState(1);

  // Fetch listings from backend
  const fetchListings = async () => {
    try {
      setLoading(true);
      const params = {
        page,
        limit: 12,
        search: searchQuery || undefined,
        category: selectedCategory !== 'All' ? selectedCategory : undefined,
        sortBy: sortBy === 'Newest' ? 'created_at' : sortBy === 'Price: Low to High' ? 'price_asc' : sortBy === 'Price: High to Low' ? 'price_desc' : 'created_at',
        sortOrder: sortBy === 'Price: Low to High' ? 'ASC' : 'DESC'
      };

      const response = await apiService.getListings(params);
      setListings(response.listings || response.data || []);
      setTotalPages(response.totalPages || Math.ceil((response.total || response.count || 0) / 12));
    } catch (error) {
      toast.error('Failed to load listings');
    } finally {
      setLoading(false);
    }
  };

  // Fetch categories from backend
  const fetchCategories = async () => {
    try {
      const response = await apiService.getCategories();
      setCategories(response.categories || response.data || []);
    } catch (error) {
      // Fallback to default categories
      setCategories(['Jobs', 'Tenders', 'Homes', 'Cars']);
    }
  };

  // Toggle favorite status
  const toggleFavorite = async (listingId) => {
    try {
      await apiService.toggleFavorite(listingId);
      
      // Update local state
      setFavorites(prev =>
        prev.includes(listingId) 
          ? prev.filter(fav => fav !== listingId) 
          : [...prev, listingId]
      );
      
      // Update the listing's favorite status
      setListings(prev =>
        prev.map(listing =>
          listing.id === listingId
            ? { ...listing, is_favorited: !listing.is_favorited }
            : listing
        )
      );
      
      toast.success(favorites.includes(listingId) ? 'Removed from favorites' : 'Added to favorites');
    } catch (error) {
      toast.error('Failed to update favorite status');
    }
  };

  // Fetch data on component mount and when filters change
  useEffect(() => {
    fetchListings();
  }, [page, searchQuery, selectedCategory, sortBy]);

  useEffect(() => {
    fetchCategories();
  }, []);

  const getDaysAgo = (dateString) => {
    const date = new Date(dateString);
    const diff = Math.floor((new Date() - date) / (1000 * 60 * 60 * 24));
    if (diff === 0) return 'Today';
    if (diff === 1) return 'Yesterday';
    return `${diff} days ago`;
  };

  const renderSpecs = (listing) => {
    // Handle specs based on category from backend
    if (listing.category_name === 'Homes' || listing.category === 'Homes') {
      return (
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
          {listing.specs?.bedrooms && (
            <Stack direction="row" spacing={0.75} alignItems="center">
              <Bed sx={{ fontSize: 14, color: 'primary.main' }} />
              <Typography variant="caption" color="text.secondary" fontWeight={500} sx={{ fontSize: '0.75rem' }}>
                {listing.specs.bedrooms} Beds
              </Typography>
            </Stack>
          )}
          {listing.specs?.bathrooms && (
            <Stack direction="row" spacing={0.75} alignItems="center">
              <Bathtub sx={{ fontSize: 14, color: 'primary.main' }} />
              <Typography variant="caption" color="text.secondary" fontWeight={500} sx={{ fontSize: '0.75rem' }}>
                {listing.specs.bathrooms} Baths
              </Typography>
            </Stack>
          )}
          {listing.specs?.area && (
            <Stack direction="row" spacing={0.75} alignItems="center">
              <SquareFoot sx={{ fontSize: 14, color: 'primary.main' }} />
              <Typography variant="caption" color="text.secondary" fontWeight={500} sx={{ fontSize: '0.75rem' }}>
                {listing.specs.area} Sq Ft
              </Typography>
            </Stack>
          )}
        </Stack>
      );
    } else if (listing.category_name === 'Cars' || listing.category === 'Cars') {
      return (
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
          {listing.specs?.year && (
            <Stack direction="row" spacing={0.75} alignItems="center">
              <CalendarToday sx={{ fontSize: 14, color: 'primary.main' }} />
              <Typography variant="caption" color="text.secondary" fontWeight={500} sx={{ fontSize: '0.75rem' }}>
                {listing.specs.year}
              </Typography>
            </Stack>
          )}
          {listing.specs?.transmission && (
            <Stack direction="row" spacing={0.75} alignItems="center">
              <Speed sx={{ fontSize: 14, color: 'primary.main' }} />
              <Typography variant="caption" color="text.secondary" fontWeight={500} sx={{ fontSize: '0.75rem' }}>
                {listing.specs.transmission}
              </Typography>
            </Stack>
          )}
          {listing.specs?.fuel && (
            <Stack direction="row" spacing={0.75} alignItems="center">
              <LocalGasStation sx={{ fontSize: 14, color: 'primary.main' }} />
              <Typography variant="caption" color="text.secondary" fontWeight={500} sx={{ fontSize: '0.75rem' }}>
                {listing.specs.fuel}
              </Typography>
            </Stack>
          )}
        </Stack>
      );
    }
    return null;
  };

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', pb: isMobile ? 10 : 4 }}>
      {/* Header */}
      <Box sx={{ bgcolor: 'primary.main', color: 'white', py: 6 }}>
        <Container maxWidth="lg">
          <Typography variant={isMobile ? "h4" : "h3"} fontWeight="bold" gutterBottom>
            All Listings
          </Typography>
          <Typography variant="body1" sx={{ opacity: 0.9 }}>
            Browse through {listings.length} available listings
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ mt: -4 }}>
        {/* Search & Filter Card */}
        <Card sx={{
          p: 3,
          borderRadius: 4,
          boxShadow: `0 8px 32px ${alpha(theme.palette.common.black, 0.1)}`,
          mb: 3
        }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={5}>
              <SmartSearch 
                onSearch={(query) => setSearchQuery(query)}
                placeholder="Search listings..."
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <FormControl fullWidth>
                <InputLabel>Category</InputLabel>
                <Select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} label="Category">
                  <MenuItem value="All">All Categories</MenuItem>
                  {categories.map(cat => (
                    <MenuItem key={cat.id || cat} value={cat.id || cat}>
                      {cat.name || cat}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <FormControl fullWidth>
                <InputLabel>Sort By</InputLabel>
                <Select value={sortBy} onChange={(e) => setSortBy(e.target.value)} label="Sort By">
                  {SORT_OPTIONS.map(opt => (
                    <MenuItem key={opt} value={opt}>{opt}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={1}>
              <Stack direction="row" spacing={1}>
                <IconButton
                  onClick={() => setViewMode('grid')}
                  sx={{
                    bgcolor: viewMode === 'grid' ? 'primary.main' : 'transparent',
                    color: viewMode === 'grid' ? 'white' : 'text.primary',
                    '&:hover': { bgcolor: viewMode === 'grid' ? 'primary.dark' : alpha(theme.palette.primary.main, 0.1) }
                  }}
                >
                  <GridView />
                </IconButton>
                <IconButton
                  onClick={() => setViewMode('list')}
                  sx={{
                    bgcolor: viewMode === 'list' ? 'primary.main' : 'transparent',
                    color: viewMode === 'list' ? 'white' : 'text.primary',
                    '&:hover': { bgcolor: viewMode === 'list' ? 'primary.dark' : alpha(theme.palette.primary.main, 0.1) }
                  }}
                >
                  <ViewList />
                </IconButton>
              </Stack>
            </Grid>
          </Grid>
        </Card>

        {/* Loading State */}
        {loading ? (
          <Grid container spacing={3}>
            {[...Array(6)].map((_, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Skeleton variant="rectangular" height={200} sx={{ borderRadius: 2, mb: 2 }} />
                <Skeleton variant="text" height={32} sx={{ mb: 1 }} />
                <Skeleton variant="text" height={24} sx={{ mb: 1 }} />
                <Skeleton variant="text" height={20} width="60%" />
              </Grid>
            ))}
          </Grid>
        ) : (
          <>
            {/* Listings Grid */}
            <Grid container spacing={3}>
              {listings.map((listing, index) => (
                <Grid item xs={12} sm={viewMode === 'grid' ? 6 : 12} md={viewMode === 'grid' ? 4 : 12} key={listing.id}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.4 }}
                  >
                    <Card
                      onClick={() => navigate(`/listings/${listing.id}`)}
                      sx={{
                        borderRadius: 4,
                        overflow: 'hidden',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        display: 'flex',
                        flexDirection: viewMode === 'list' ? 'row' : 'column',
                        height: viewMode === 'list' ? 'auto' : '100%',
                        '&:hover': {
                          transform: 'translateY(-4px)',
                          boxShadow: 4
                        }
                      }}
                    >
                      {/* Image Section */}
                      <Box sx={{
                        position: 'relative',
                        width: viewMode === 'list' ? 300 : '100%',
                        height: viewMode === 'list' ? 200 : 220,
                        flexShrink: 0
                      }}>
                        <Box
                          component="img"
                          src={listing.image_url || listing.image || 'https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=500'}
                          alt={listing.title}
                          sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                        {/* Category Badge */}
                        <Chip
                          label={listing.category_name || listing.category}
                          size="small"
                          sx={{
                            position: 'absolute',
                            top: 12,
                            left: 12,
                            bgcolor: alpha(theme.palette.background.paper, 0.95),
                            fontWeight: 600,
                            fontSize: '0.6875rem'
                          }}
                        />
                        {/* Days Ago Badge */}
                        <Chip
                          label={getDaysAgo(listing.created_at)}
                          size="small"
                          sx={{
                            position: 'absolute',
                            top: 12,
                            right: 12,
                            bgcolor: alpha('#000', 0.7),
                            color: 'white',
                            fontWeight: 600,
                            fontSize: '0.625rem'
                          }}
                        />
                        {/* Favorite Button */}
                        <IconButton
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(listing.id);
                          }}
                          sx={{
                            position: 'absolute',
                            bottom: 12,
                            left: 12,
                            bgcolor: alpha('#fff', 0.9),
                            '&:hover': { bgcolor: 'white' }
                          }}
                        >
                          {listing.is_favorited || favorites.includes(listing.id) ? (
                            <Favorite color="error" />
                          ) : (
                            <FavoriteBorder />
                          )}
                        </IconButton>
                      </Box>

                      {/* Content Section */}
                      <Box
                        sx={{
                          p: 2.5,
                          flex: 1,
                          display: 'flex',
                          flexDirection: 'column',
                          minHeight: viewMode === 'grid' ? { xs: 260, sm: 210 } : 'auto'
                        }}
                      >
                        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={1.5}>
                          <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.6875rem', fontWeight: 600 }}>
                            {listing.type}
                          </Typography>
                          <Stack direction="row" spacing={0.5} alignItems="center">
                            <CalendarToday sx={{ fontSize: 12, color: 'text.secondary' }} />
                            <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.625rem' }}>
                              {getDaysAgo(listing.created_at)}
                            </Typography>
                          </Stack>
                        </Stack>

                        <Typography variant="h6" sx={{
                          fontWeight: 'bold',
                          mb: 1.5,
                          fontSize: '1.05rem',
                          lineHeight: 1.4,
                          minHeight: 48,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical'
                        }}>
                          {listing.title}
                        </Typography>

                        <Stack direction="row" spacing={0.5} alignItems="center" mb={1.5}>
                          <LocationOn sx={{ fontSize: 16, color: 'text.secondary' }} />
                          <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.8125rem' }} noWrap>
                            {listing.location}
                          </Typography>
                        </Stack>

                        {/* Specs */}
                        {renderSpecs(listing) && (
                          <>
                            <Divider sx={{ my: 1.5 }} />
                            <Box sx={{ mb: 1.5 }}>
                              {renderSpecs(listing)}
                            </Box>
                          </>
                        )}

                        {/* Price */}
                        <Box sx={{ mt: 'auto' }}>
                          <Typography variant="h6" color="primary.main" fontWeight="bold" sx={{ fontSize: '1.25rem' }}>
                            ETB {listing.price}
                          </Typography>
                          {/* Live Activity Indicators */}
                          <LiveActivityIndicators listing={listing} compact />
                        </Box>
                      </Box>
                    </Card>
                  </motion.div>
                </Grid>
              ))}
            </Grid>

            {/* Empty State */}
            {listings.length === 0 && !loading && (
              <Box sx={{ textAlign: 'center', py: 8 }}>
                <Typography variant="h6" color="text.secondary" gutterBottom>
                  No listings found
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Try adjusting your search or filters
                </Typography>
              </Box>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                <Pagination
                  count={totalPages}
                  page={page}
                  onChange={(e, value) => setPage(value)}
                  color="primary"
                  size={isMobile ? "small" : "medium"}
                />
              </Box>
            )}
          </>
        )}
      </Container>
    </Box>
  );
};

export default ListingsPage;