import React, { useState, useEffect } from 'react';
import {
  Container, Typography, Box, Grid, Card, Chip,
  useTheme, useMediaQuery, Stack,
  CircularProgress, Alert
} from '@mui/material';
import {
  Business, LocationOn, Work
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { alpha } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';
import apiService from '../services/api';

// Import Love Features
import SmartSearch from '../components/SmartSearch';
import LiveActivityIndicators from '../components/LiveActivityIndicators';
// SmartRecommendations and SavedSearches removed for now

const FILTERS = ['All Jobs', 'Full Time', 'Part Time', 'Remote', 'Internship', 'Contract'];

const JobsPage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All Jobs');
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        setError(null);
        const params = {
          category: 'jobs',
          type: selectedFilter !== 'All Jobs' ? selectedFilter : undefined,
          search: searchQuery || undefined
        };
        const response = await apiService.getListings(params);
        setJobs(response.listings || response || []);
      } catch (err) {
        setError('Failed to load jobs');
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, [selectedFilter, searchQuery]);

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
        backgroundImage: 'url(https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1080)',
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
              Jobs
            </Typography>
            <Typography variant={isMobile ? "h5" : "h4"} sx={{
              fontFamily: 'Playfair Display, serif',
              fontStyle: 'italic',
              mb: 3,
              opacity: 0.7
            }}>
              Career Opportunities
            </Typography>
            <Typography variant={isMobile ? "body1" : "h6"} sx={{
              mb: 4,
              maxWidth: 600,
              mx: 'auto',
              opacity: 0.8,
              lineHeight: 1.6
            }}>
              Find your dream job in Ethiopia's growing job market. Connect with top employers.
            </Typography>

            <Box sx={{ maxWidth: 600, mx: 'auto' }}>
              <SmartSearch 
                onSearch={(query) => setSearchQuery(query)}
                placeholder="Search jobs..."
              />
            </Box>
          </motion.div>
        </Container>
      </Box>

      {/* Filter Chips */}
      <Box sx={{ bgcolor: 'background.default', pt: 3, pb: 1 }}>
        <Box sx={{
          overflowX: 'auto',
          px: 3,
          '&::-webkit-scrollbar': { display: 'none' },
          msOverflowStyle: 'none',
          scrollbarWidth: 'none'
        }}>
          <Stack direction="row" spacing={1.25} sx={{ minWidth: 'max-content' }}>
            {FILTERS.map((filter) => {
              const isSelected = selectedFilter === filter;
              return (
                <Chip
                  key={filter}
                  label={filter}
                  onClick={() => setSelectedFilter(filter)}
                  sx={{
                    bgcolor: isSelected ? 'primary.main' : 'background.paper',
                    color: isSelected ? 'primary.contrastText' : 'text.primary',
                    borderRadius: '20px',
                    px: 2,
                    py: 2.8,
                    border: isSelected ? 'none' : `1px solid ${alpha(theme.palette.divider, 0.5)}`,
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
      </Box>

      {/* Jobs Grid */}
      <Container maxWidth="lg" sx={{ py: 3 }}>
        <Grid container spacing={3}>
          {jobs.map((job, index) => (
            <Grid item xs={12} lg={6} key={job.id}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
              >
                <Card
                  onClick={() => navigate(`/listings/${job.id}`)}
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
                  <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                    {/* Image Section */}
                    <Box sx={{ position: 'relative', height: 200 }}>
                      <Box
                        component="img"
                        src={job.image || job.images?.[0] || 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=500'}
                        alt={job.title}
                        sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                      
                      {/* Job Type Badge */}
                      <Box sx={{
                        position: 'absolute',
                        top: 12,
                        left: 12,
                        bgcolor: alpha(theme.palette.background.paper, 0.95),
                        borderRadius: '20px',
                        px: 1.5,
                        py: 0.75,
                        boxShadow: `0 2px 8px ${alpha('#000', 0.1)}`
                      }}>
                        <Typography variant="caption" sx={{ fontWeight: 700, fontSize: '0.6875rem' }}>
                          {job.type}
                        </Typography>
                      </Box>
                      
                      {/* Days Ago Badge */}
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
                          {getDaysAgo(job.created_at || job.createdAt)}
                        </Typography>
                      </Box>
                      
                      {/* Salary Badge */}
                      {job.price && job.price !== '0' && (
                        <Box sx={{
                          position: 'absolute',
                          bottom: 12,
                          right: 12,
                          bgcolor: 'primary.main',
                          borderRadius: '20px',
                          px: 1.5,
                          py: 0.75,
                          boxShadow: `0 2px 8px ${alpha(theme.palette.primary.main, 0.3)}`
                        }}>
                          <Typography variant="caption" sx={{ color: 'white', fontWeight: 'bold', fontSize: '0.8125rem' }}>
                            ETB {job.price}
                          </Typography>
                        </Box>
                      )}

                      {/* Live Activity Indicator */}
                      <Box sx={{ position: 'absolute', bottom: 12, left: 12 }}>
                        <LiveActivityIndicators listing={job} compact />
                      </Box>
                    </Box>

                    {/* Content Section */}
                    <Box sx={{ p: 2, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-evenly' }}>
                      <Typography variant="h6" sx={{
                        fontFamily: 'Playfair Display, serif',
                        fontWeight: 'bold',
                        fontSize: '1.125rem',
                        mb: 1,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap'
                      }}>
                        {job.title}
                      </Typography>

                      <Stack direction="row" spacing={0.5} alignItems="center" mb={0.5}>
                        <Business sx={{ fontSize: 14, color: alpha(theme.palette.text.primary, 0.6) }} />
                        <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem' }} noWrap>
                          {job.company || 'Unknown Company'}
                        </Typography>
                      </Stack>

                      <Stack direction="row" spacing={0.5} alignItems="center">
                        <LocationOn sx={{ fontSize: 14, color: alpha(theme.palette.text.primary, 0.6) }} />
                        <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem' }} noWrap>
                          {job.location}
                        </Typography>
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

export default JobsPage;
