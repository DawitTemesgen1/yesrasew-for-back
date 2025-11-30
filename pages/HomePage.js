import React, { useState, useEffect } from 'react';
import {
  Container, Typography, Box, Grid, Card, CardContent, TextField,
  Button, InputAdornment, IconButton, useTheme, useMediaQuery,
  Stack, CircularProgress, Alert,
} from '@mui/material';
import {
  Search, Work, Gavel, Apartment, DirectionsCar,
  LocationOn, VerifiedUser, Security, AutoAwesome,
  ArrowForward, Clear
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { alpha } from '@mui/material/styles';
import apiService from '../services/api';

const HomePage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [categories, setCategories] = useState([]);
  const [featuredListings, setFeaturedListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Fetch categories and featured listings in parallel
        const [categoriesData, listingsData] = await Promise.all([
          apiService.getCategories(),
          apiService.getListings({ limit: 8, sortBy: 'created_at', sortOrder: 'DESC' })
        ]);
        
        setCategories(categoriesData);
        setFeaturedListings(listingsData.listings || listingsData || []);
      } catch (err) {
        setError('Failed to load data. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/listings?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  // Get icon for category
  const getCategoryIcon = (categoryName) => {
    const icons = {
      'jobs': <Work fontSize="large" />,
      'tenders': <Gavel fontSize="large" />,
      'homes': <Apartment fontSize="large" />,
      'cars': <DirectionsCar fontSize="large" />,
    };
    return icons[categoryName?.toLowerCase()] || <Work fontSize="large" />;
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
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh' }}>
      {/* Hero Section */}
      <Box sx={{
        height: { xs: 600, md: 650 },
        position: 'relative',
        backgroundImage: 'url(https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=1080)',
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
            <Typography variant={isMobile ? "h3" : "h1"} sx={{
              fontFamily: 'Playfair Display, serif',
              fontWeight: 700,
              mb: 1,
              color: theme.palette.secondary.main
            }}>
              Find Your Next Opportunity
            </Typography>
            <Typography variant={isMobile ? "h5" : "h4"} sx={{
              fontFamily: 'Playfair Display, serif',
              fontStyle: 'italic',
              mb: 3,
              opacity: 0.9
            }}>
              Jobs, Tenders, Homes & Cars
            </Typography>
            <Typography variant={isMobile ? "h6" : "h3"} sx={{
              fontWeight: 600,
              mb: 4,
              maxWidth: 800,
              mx: 'auto',
              lineHeight: 1.2
            }}>
              The Gateway to Ethiopian Modern Marketplace
            </Typography>

            <Box sx={{ maxWidth: 600, mx: 'auto' }}>
              <TextField
                fullWidth
                placeholder="What are you looking for?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                variant="outlined"
                sx={{
                  bgcolor: 'white',
                  borderRadius: 3,
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 3,
                    '& fieldset': { border: 'none' },
                  }
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search color="primary" />
                    </InputAdornment>
                  ),
                  endAdornment: searchQuery && (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setSearchQuery('')}>
                        <Clear />
                      </IconButton>
                    </InputAdornment>
                  )
                }}
              />
            </Box>
          </motion.div>
        </Container>
      </Box>

      {/* Popular Categories */}
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Typography variant={isMobile ? "h5" : "h4"} fontWeight="bold">
            Popular Categories
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {categories.map((cat, i) => (
            <Grid item xs={6} md={3} key={cat.id}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <Card
                  onClick={() => navigate(`/${cat.slug}`)}
                  sx={{
                    cursor: 'pointer',
                    borderRadius: 4,
                    height: 200,
                    position: 'relative',
                    overflow: 'hidden',
                    '&:hover': {
                      transform: 'translateY(-5px)',
                      boxShadow: 8
                    },
                    transition: '0.3s'
                  }}
                >
                  <Box sx={{
                    position: 'absolute',
                    top: 0, left: 0, right: 0, bottom: 0,
                    backgroundImage: `url(${cat.image || 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=1080'})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }} />
                  <Box sx={{
                    position: 'absolute',
                    top: 0, left: 0, right: 0, bottom: 0,
                    bgcolor: 'rgba(0,0,0,0.5)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white'
                  }}>
                    <Box sx={{ mb: 1 }}>{getCategoryIcon(cat.name)}</Box>
                    <Typography variant="h6" fontWeight="bold">{cat.name}</Typography>
                  </Box>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Posts Section - Main Content */}
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Typography variant={isMobile ? "h5" : "h4"} fontWeight="bold">
            Latest Posts
          </Typography>
          <Button endIcon={<ArrowForward />} color="primary">View All Posts</Button>
        </Box>

        <Grid container spacing={3}>
          {featuredListings.map((listing, i) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={listing.id}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <ListingCard key={listing.id} listing={listing} index={i} />
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Recently Added */}
      <Box sx={{ bgcolor: 'background.paper', py: 6 }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
            <Typography variant={isMobile ? "h5" : "h4"} fontWeight="bold">
              Recently Added
            </Typography>
            <Button endIcon={<ArrowForward />} color="primary">View All</Button>
          </Box>

          <Box sx={{
            display: 'flex',
            overflowX: 'auto',
            pb: 2,
            gap: 3,
            '&::-webkit-scrollbar': { display: 'none' },
            msOverflowStyle: 'none',
            scrollbarWidth: 'none'
          }}>
            {featuredListings.slice(0, 4).map((listing, i) => (
              <ListingCard key={listing.id} listing={listing} index={i} />
            ))}
          </Box>
        </Container>
      </Box>

      {/* Premium Properties */}
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Typography variant={isMobile ? "h5" : "h4"} fontWeight="bold">
            Premium Properties
          </Typography>
          <Button endIcon={<ArrowForward />} color="primary">View All</Button>
        </Box>

        <Box sx={{
          display: 'flex',
          overflowX: 'auto',
          pb: 2,
          gap: 3,
          '&::-webkit-scrollbar': { display: 'none' }
        }}>
          {featuredListings.slice(4, 8).map((listing, i) => (
            <ListingCard key={listing.id} listing={listing} index={i} />
          ))}
        </Box>
      </Container>

      {/* Why Choose Us */}
      <Box sx={{ bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.05)' : 'white', py: 8 }}>
        <Container maxWidth="lg">
          <Typography variant={isMobile ? "h4" : "h3"} fontWeight="bold" textAlign="center" mb={6}>
            Our Promise
          </Typography>

          <Grid container spacing={4}>
            <BenefitItem
              icon={<VerifiedUser sx={{ fontSize: 40, color: 'primary.main' }} />}
              title="Verified Quality"
              desc="Every listing is verified by our team to ensure the highest quality standards."
            />
            <BenefitItem
              icon={<Security sx={{ fontSize: 40, color: 'primary.main' }} />}
              title="Secure Transactions"
              desc="We provide a secure environment for all your business transactions."
            />
            <BenefitItem
              icon={<AutoAwesome sx={{ fontSize: 40, color: 'primary.main' }} />}
              title="Premium Experience"
              desc="Enjoy a seamless and premium user experience tailored for you."
            />
          </Grid>
        </Container>
      </Box>

      {/* Market Insights */}
      <Box sx={{ bgcolor: alpha(theme.palette.primary.main, 0.05), py: 8 }}>
        <Container maxWidth="lg">
          <Typography variant={isMobile ? "h4" : "h3"} fontWeight="bold" textAlign="center" mb={2}>
            Market Insights
          </Typography>
          <Typography variant="h6" textAlign="center" color="text.secondary" mb={6}>
            Stay updated with the latest trends in the Ethiopian market
          </Typography>

          <Grid container spacing={4}>
            <InsightItem
              title="Job Opportunities"
              value={featuredListings.filter(l => l.category === 'jobs' || l.type === 'jobs').length + '+'}
              desc="Active Listings"
              color="success.main"
            />
            <InsightItem
              title="Properties"
              value={featuredListings.filter(l => l.category === 'homes' || l.type === 'homes').length + '+'}
              desc="Available Properties"
              color="info.main"
            />
            <InsightItem
              title="Cars"
              value={featuredListings.filter(l => l.category === 'cars' || l.type === 'cars').length + '+'}
              desc="Available Cars"
              color="warning.main"
            />
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

// ListingCard Component
const ListingCard = ({ listing, index }) => {
  const navigate = useNavigate();

  // Handle real backend data structure
  const imageUrl = listing.images?.[0] || listing.image || 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=500';
  const title = listing.title || listing.name || 'Untitled Listing';
  const location = listing.location || `${listing.city || ''}, ${listing.country || 'Ethiopia'}`.replace(/^,\s/, '');
  const price = listing.price ? (listing.type === 'tender' ? 'Tender' : `ETB ${listing.price.toLocaleString()}`) : 'Price on request';

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
    >
      <Card
        onClick={() => navigate(`/listings/${listing.id}`)}
        sx={{
          minWidth: 280,
          maxWidth: 280,
          borderRadius: 4,
          cursor: 'pointer',
          '&:hover': { transform: 'translateY(-5px)', boxShadow: 8 },
          transition: 'all 0.3s ease'
        }}
      >
        <Box sx={{ height: 160, overflow: 'hidden' }}>
          <Box
            component="img"
            src={imageUrl}
            alt={title}
            sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </Box>
        <CardContent>
          <Typography variant="h6" fontWeight="bold" noWrap title={title}>
            {title}
          </Typography>
          <Stack direction="row" alignItems="center" spacing={0.5} sx={{ mt: 1, mb: 1, color: 'text.secondary' }}>
            <LocationOn fontSize="small" />
            <Typography variant="body2" noWrap>{location}</Typography>
          </Stack>
          <Typography variant="h6" color="primary" fontWeight="bold">
            {price}
          </Typography>
        </CardContent>
      </Card>
    </motion.div>
  );
};

const BenefitItem = ({ icon, title, desc }) => (
  <Grid item xs={12} md={4}>
    <Box sx={{ textAlign: 'center', p: 2 }}>
      <Box sx={{ mb: 2 }}>{icon}</Box>
      <Typography variant="h5" fontWeight="bold" gutterBottom>{title}</Typography>
      <Typography color="text.secondary">{desc}</Typography>
    </Box>
  </Grid>
);

const InsightItem = ({ title, value, desc, color }) => (
  <Grid item xs={12} md={4}>
    <Card sx={{ textAlign: 'center', p: 4, borderRadius: 4, borderTop: `4px solid`, borderColor: color }}>
      <Typography variant="h6" color="text.secondary" gutterBottom>{title}</Typography>
      <Typography variant="h3" fontWeight="bold" sx={{ color: color, my: 1 }}>{value}</Typography>
      <Typography variant="body1" fontWeight="medium">{desc}</Typography>
    </Card>
  </Grid>
);

export default HomePage;