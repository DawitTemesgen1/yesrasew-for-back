import React, { useState } from 'react';
import {
  Container, Paper, Typography, Box, Stepper, Step, StepLabel, Button,
  Grid, TextField, MenuItem, FormControl, InputLabel, Select, Stack,
  Card, CardContent, IconButton, useTheme, useMediaQuery, InputAdornment
} from '@mui/material';
import {
  CloudUpload, Delete, DirectionsCar, Home, Work, Gavel,
  CheckCircle, ArrowBack, ArrowForward, AttachMoney, LocationOn
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { alpha } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import apiService from '../services/api';

const CATEGORIES = [
  { id: '1', label: 'Homes', icon: <Home sx={{ fontSize: 40 }} /> },
  { id: '2', label: 'Cars', icon: <DirectionsCar sx={{ fontSize: 40 }} /> },
  { id: '3', label: 'Jobs', icon: <Work sx={{ fontSize: 40 }} /> },
  { id: '4', label: 'Tenders', icon: <Gavel sx={{ fontSize: 40 }} /> }
];

const STEPS = ['Select Category', 'Basic Details', 'Specifics', 'Images', 'Review'];

const PostAdPage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    category: '',
    title: '',
    price: '',
    location: '',
    description: '',
    // Specifics
    bedrooms: '',
    bathrooms: '',
    area: '',
    make: '',
    model: '',
    year: '',
    transmission: '',
    fuel: '',
    jobType: '',
    experience: '',
    deadline: '',
    // Images
    images: []
  });

  const handleNext = () => {
    if (activeStep === STEPS.length - 1) {
      handleSubmit();
    } else {
      setActiveStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      // Prepare data for API matching backend structure
      const listingData = {
        category_id: formData.category, // Backend expects category_id
        title: formData.title,
        description: formData.description,
        price: parseFloat(formData.price) || 0,
        city: formData.location, // Map location to city
        specific_location: formData.location,
        type: 'sale', // Default type
        // Add category-specific fields
        ...(formData.category === '1' && {
          bedrooms: parseInt(formData.bedrooms) || null,
          bathrooms: parseInt(formData.bathrooms) || null,
          area_sqft: parseInt(formData.area) || null,
          property_type: 'apartment', // Default property type
        }),
        ...(formData.category === '2' && {
          make: formData.make,
          model: formData.model,
          year: parseInt(formData.year) || new Date().getFullYear(),
          transmission: formData.transmission,
          fuel: formData.fuel
        }),
        ...(formData.category === '3' && {
          jobType: formData.jobType,
          experience: formData.experience,
          deadline: formData.deadline
        }),
        ...(formData.category === '4' && {
          deadline: formData.deadline
        })
      };

      // Send to backend
      const response = await apiService.createListing(listingData);
      
      setLoading(false);
      toast.success('Listing posted successfully! It will be reviewed shortly.');
      navigate('/profile');
    } catch (error) {
      setLoading(false);
      toast.error('Failed to post listing. Please try again.');
      console.error('Error posting listing:', error);
    }
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files.map(file => URL.createObjectURL(file));
    setFormData({ ...formData, images: [...formData.images, ...newImages] });
  };

  const removeImage = (index) => {
    const newImages = formData.images.filter((_, i) => i !== index);
    setFormData({ ...formData, images: newImages });
  };

  const renderCategorySelection = () => (
    <Grid container spacing={3}>
      {CATEGORIES.map((cat) => (
        <Grid item xs={6} md={3} key={cat.id}>
          <Card
            onClick={() => setFormData({ ...formData, category: cat.id })}
            sx={{
              cursor: 'pointer',
              textAlign: 'center',
              p: 3,
              border: formData.category === cat.id ? `2px solid ${theme.palette.primary.main}` : `1px solid ${theme.palette.divider}`,
              bgcolor: formData.category === cat.id ? alpha(theme.palette.primary.main, 0.05) : 'background.paper',
              transition: 'all 0.2s',
              '&:hover': { transform: 'translateY(-4px)', boxShadow: 4 }
            }}
          >
            <Box sx={{ color: formData.category === cat.id ? 'primary.main' : 'text.secondary', mb: 2 }}>
              {cat.icon}
            </Box>
            <Typography variant="h6" fontWeight="bold" color={formData.category === cat.id ? 'primary.main' : 'text.primary'}>
              {cat.label}
            </Typography>
          </Card>
        </Grid>
      ))}
    </Grid>
  );

  const renderBasicDetails = () => (
    <Stack spacing={3}>
      <TextField
        fullWidth
        label="Listing Title"
        value={formData.title}
        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        placeholder="e.g., 3 Bedroom Apartment in Bole"
      />
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Price"
            type="number"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            InputProps={{
              startAdornment: <InputAdornment position="start">ETB</InputAdornment>
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Location"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            InputProps={{
              startAdornment: <InputAdornment position="start"><LocationOn /></InputAdornment>
            }}
          />
        </Grid>
      </Grid>
      <TextField
        fullWidth
        label="Description"
        multiline
        rows={6}
        value={formData.description}
        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        placeholder="Describe your listing in detail..."
      />
    </Stack>
  );

  const renderSpecifics = () => {
    switch (formData.category) {
      case 'homes':
        return (
          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Bedrooms"
                type="number"
                value={formData.bedrooms}
                onChange={(e) => setFormData({ ...formData, bedrooms: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Bathrooms"
                type="number"
                value={formData.bathrooms}
                onChange={(e) => setFormData({ ...formData, bathrooms: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Area (sqm)"
                type="number"
                value={formData.area}
                onChange={(e) => setFormData({ ...formData, area: e.target.value })}
              />
            </Grid>
          </Grid>
        );
      case 'cars':
        return (
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Make"
                value={formData.make}
                onChange={(e) => setFormData({ ...formData, make: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Model"
                value={formData.model}
                onChange={(e) => setFormData({ ...formData, model: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Year"
                type="number"
                value={formData.year}
                onChange={(e) => setFormData({ ...formData, year: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <FormControl fullWidth>
                <InputLabel>Transmission</InputLabel>
                <Select
                  value={formData.transmission}
                  label="Transmission"
                  onChange={(e) => setFormData({ ...formData, transmission: e.target.value })}
                >
                  <MenuItem value="Automatic">Automatic</MenuItem>
                  <MenuItem value="Manual">Manual</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={4}>
              <FormControl fullWidth>
                <InputLabel>Fuel Type</InputLabel>
                <Select
                  value={formData.fuel}
                  label="Fuel Type"
                  onChange={(e) => setFormData({ ...formData, fuel: e.target.value })}
                >
                  <MenuItem value="Petrol">Petrol</MenuItem>
                  <MenuItem value="Diesel">Diesel</MenuItem>
                  <MenuItem value="Electric">Electric</MenuItem>
                  <MenuItem value="Hybrid">Hybrid</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        );
      case 'jobs':
        return (
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Job Type</InputLabel>
                <Select
                  value={formData.jobType}
                  label="Job Type"
                  onChange={(e) => setFormData({ ...formData, jobType: e.target.value })}
                >
                  <MenuItem value="Full-time">Full-time</MenuItem>
                  <MenuItem value="Part-time">Part-time</MenuItem>
                  <MenuItem value="Contract">Contract</MenuItem>
                  <MenuItem value="Freelance">Freelance</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Experience Level</InputLabel>
                <Select
                  value={formData.experience}
                  label="Experience Level"
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                >
                  <MenuItem value="Entry">Entry Level</MenuItem>
                  <MenuItem value="Mid">Mid Level</MenuItem>
                  <MenuItem value="Senior">Senior Level</MenuItem>
                  <MenuItem value="Executive">Executive</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        );
      default:
        return (
          <Typography color="text.secondary" align="center">
            No specific details needed for this category.
          </Typography>
        );
    }
  };

  const renderImages = () => (
    <Box>
      <Box
        sx={{
          border: `2px dashed ${theme.palette.divider}`,
          borderRadius: 2,
          p: 4,
          textAlign: 'center',
          cursor: 'pointer',
          bgcolor: alpha(theme.palette.primary.main, 0.02),
          '&:hover': { bgcolor: alpha(theme.palette.primary.main, 0.05) }
        }}
        component="label"
      >
        <input
          type="file"
          hidden
          multiple
          accept="image/*"
          onChange={handleImageUpload}
        />
        <CloudUpload sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
        <Typography variant="h6" gutterBottom>
          Click to upload images
        </Typography>
        <Typography variant="body2" color="text.secondary">
          JPG, PNG or GIF (Max 5MB)
        </Typography>
      </Box>

      {formData.images.length > 0 && (
        <Grid container spacing={2} sx={{ mt: 3 }}>
          {formData.images.map((img, index) => (
            <Grid item xs={6} sm={4} md={3} key={index}>
              <Box sx={{ position: 'relative', paddingTop: '100%' }}>
                <Box
                  component="img"
                  src={img}
                  sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    borderRadius: 2
                  }}
                />
                <IconButton
                  size="small"
                  onClick={() => removeImage(index)}
                  sx={{
                    position: 'absolute',
                    top: 8,
                    right: 8,
                    bgcolor: 'error.main',
                    color: 'white',
                    '&:hover': { bgcolor: 'error.dark' }
                  }}
                >
                  <Delete fontSize="small" />
                </IconButton>
              </Box>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );

  const renderReview = () => (
    <Stack spacing={3}>
      <Card variant="outlined">
        <CardContent>
          <Typography variant="h6" gutterBottom color="primary">
            Basic Information
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Typography variant="subtitle2" color="text.secondary">Title</Typography>
              <Typography variant="body1">{formData.title}</Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="subtitle2" color="text.secondary">Price</Typography>
              <Typography variant="body1">ETB {formData.price}</Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="subtitle2" color="text.secondary">Category</Typography>
              <Typography variant="body1" sx={{ textTransform: 'capitalize' }}>{formData.category}</Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="subtitle2" color="text.secondary">Location</Typography>
              <Typography variant="body1">{formData.location}</Typography>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <Card variant="outlined">
        <CardContent>
          <Typography variant="h6" gutterBottom color="primary">
            Description
          </Typography>
          <Typography variant="body2" sx={{ whiteSpace: 'pre-line' }}>
            {formData.description}
          </Typography>
        </CardContent>
      </Card>

      {formData.images.length > 0 && (
        <Card variant="outlined">
          <CardContent>
            <Typography variant="h6" gutterBottom color="primary">
              Images ({formData.images.length})
            </Typography>
            <Stack direction="row" spacing={2} sx={{ overflowX: 'auto', pb: 1 }}>
              {formData.images.map((img, idx) => (
                <Box
                  key={idx}
                  component="img"
                  src={img}
                  sx={{ width: 100, height: 100, borderRadius: 1, objectFit: 'cover', flexShrink: 0 }}
                />
              ))}
            </Stack>
          </CardContent>
        </Card>
      )}
    </Stack>
  );

  const getStepContent = (step) => {
    switch (step) {
      case 0: return renderCategorySelection();
      case 1: return renderBasicDetails();
      case 2: return renderSpecifics();
      case 3: return renderImages();
      case 4: return renderReview();
      default: return 'Unknown step';
    }
  };

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', pb: 8 }}>
      <Box sx={{ bgcolor: 'primary.main', color: 'white', py: 6 }}>
        <Container maxWidth="lg">
          <Typography variant={isMobile ? "h4" : "h3"} fontWeight="bold" gutterBottom>
            Post New Ad
          </Typography>
          <Typography variant="body1" sx={{ opacity: 0.9 }}>
            Reach thousands of buyers in minutes
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="md" sx={{ mt: -4 }}>
        <Paper sx={{ p: { xs: 2, md: 4 }, borderRadius: 4 }}>
          <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 4 }}>
            {STEPS.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Box sx={{ minHeight: 300 }}>
                {getStepContent(activeStep)}
              </Box>
            </motion.div>
          </AnimatePresence>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 6, pt: 2, borderTop: `1px solid ${theme.palette.divider}` }}>
            <Button
              disabled={activeStep === 0}
              onClick={handleBack}
              startIcon={<ArrowBack />}
              sx={{ px: 3 }}
            >
              Back
            </Button>
            <Button
              variant="contained"
              onClick={handleNext}
              endIcon={activeStep === STEPS.length - 1 ? <CheckCircle /> : <ArrowForward />}
              disabled={activeStep === 0 && !formData.category}
              sx={{ px: 4, borderRadius: 3 }}
            >
              {activeStep === STEPS.length - 1 ? (loading ? 'Posting...' : 'Post Ad') : 'Next'}
            </Button>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default PostAdPage;
