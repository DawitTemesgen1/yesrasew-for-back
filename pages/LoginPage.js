import React, { useState } from 'react';
import {
  Container, Paper, Typography, TextField, Button, Box, Link, Divider,
  CircularProgress, useTheme, Stack, IconButton, InputAdornment,
  Alert, Snackbar, ToggleButton, ToggleButtonGroup, FormControlLabel, Checkbox
} from '@mui/material';
import {
  Visibility, VisibilityOff, Email, Lock, ArrowBack, CheckCircle, Phone,
  Business, Person
} from '@mui/icons-material';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { alpha } from '@mui/material/styles';
import { apiService } from '../services/api';

const LoginPage = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const [loginType, setLoginType] = useState('email');
  const [formData, setFormData] = useState({ 
    email: '', 
    phone: '',
    password: '' 
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    
    if (loginType === 'email') {
      if (!formData.email.trim()) {
        newErrors.email = 'Email is required';
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = 'Email is invalid';
      }
    } else {
      if (!formData.phone.trim()) {
        newErrors.phone = 'Phone number is required';
      } else if (!/^\+251\s?9\d{2}\s?\d{6}$/.test(formData.phone.replace(/\s/g, ''))) {
        newErrors.phone = 'Please enter a valid Ethiopian phone number';
      }
    }
    
    if (!formData.password.trim()) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setLoading(true);
    
    try {
      // Call real login API
      const loginData = loginType === 'email' 
        ? { email: formData.email, password: formData.password }
        : { phone: formData.phone, password: formData.password };
      
      const response = await apiService.login(loginData);
      
      // Store real token
      localStorage.setItem('token', response.token);
      localStorage.setItem('user', JSON.stringify(response.user));
      
      setLoading(false);
      setShowSuccess(true);
      toast.success('Login successful!');
      
      setTimeout(() => {
        navigate('/');
      }, 1500);
    } catch (error) {
      setLoading(false);
      toast.error(error.message || 'Login failed. Please try again.');
      console.error('Login error:', error);
    }
  };

  return (
    <Box sx={{ 
      bgcolor: 'background.default', 
      minHeight: '100vh',
      backgroundImage: {
        xs: 'linear-gradient(rgba(255,255,255,0.92), rgba(255,255,255,0.92)), url("https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1080")',
        md: 'linear-gradient(rgba(255,255,255,0.95), rgba(255,255,255,0.95)), url("https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1080")'
      },
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      {/* Header */}
      <Box sx={{ 
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1,
        bgcolor: 'primary.main',
        color: 'white',
        py: 2,
        boxShadow: 2
      }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <IconButton 
              onClick={() => navigate('/')}
              sx={{ color: 'white', mr: 2 }}
            >
              <ArrowBack />
            </IconButton>
            <Typography variant="h6" fontWeight="bold">
              Welcome Back
            </Typography>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="sm" sx={{ pt: 8, position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Paper 
            sx={{ 
              p: { xs: 3, md: 4 }, 
              borderRadius: 4,
              boxShadow: `0 8px 32px ${alpha(theme.palette.common.black, 0.1)}`,
              backdropFilter: 'blur(10px)',
              backgroundColor: alpha(theme.palette.background.paper, 0.95),
              border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
            }}
          >
            {/* Logo/Brand Section */}
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <Box sx={{
                width: 80,
                height: 80,
                bgcolor: 'primary.main',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mx: 'auto',
                mb: 2,
                boxShadow: `0 4px 20px ${alpha(theme.palette.primary.main, 0.3)}`
              }}>
                <Typography variant="h4" color="white" fontWeight="bold">
                  YS
                </Typography>
              </Box>
              <Typography variant="h4" fontWeight="bold" gutterBottom>
                Sign In
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Welcome back to Yesira Sew - Quality Gold
              </Typography>
            </Box>

            {/* Login Type Toggle */}
            <Box sx={{ mb: 4 }}>
              <Typography variant="body2" color="text.secondary" gutterBottom sx={{ textAlign: 'center', mb: 2 }}>
                Choose your login method
              </Typography>
              <ToggleButtonGroup
                value={loginType}
                exclusive
                onChange={(e, newType) => {
                  if (newType !== null) {
                    setLoginType(newType);
                    setErrors({});
                  }
                }}
                sx={{ 
                  width: '100%',
                  '& .MuiToggleButton-root': {
                    py: 2,
                    px: 3,
                    borderRadius: 3,
                    textTransform: 'none',
                    fontWeight: 600,
                    fontSize: '1rem',
                    border: `2px solid ${alpha(theme.palette.divider, 0.3)}`,
                    '&:not(:first-of-type)': {
                      ml: 1,
                    },
                    '&.Mui-selected': {
                      bgcolor: alpha(theme.palette.primary.main, 0.1),
                      color: 'primary.main',
                      borderColor: 'primary.main',
                      boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.2)}`,
                    },
                    '&:hover': {
                      bgcolor: alpha(theme.palette.action.hover, 0.04),
                    }
                  }
                }}
              >
                <ToggleButton value="email" sx={{ flex: 1 }}>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Email sx={{ fontSize: 24 }} />
                    <Typography>Email</Typography>
                  </Stack>
                </ToggleButton>
                <ToggleButton value="phone" sx={{ flex: 1 }}>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Phone sx={{ fontSize: 24 }} />
                    <Typography>Phone</Typography>
                  </Stack>
                </ToggleButton>
              </ToggleButtonGroup>
            </Box>

            <form onSubmit={handleSubmit}>
              <Stack spacing={3}>
                {loginType === 'email' ? (
                  <TextField
                    fullWidth
                    label="Email Address"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    error={!!errors.email}
                    helperText={errors.email}
                    disabled={loading}
                    placeholder="Enter your email address"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Email color="primary" sx={{ fontSize: 20 }} />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 3,
                        fontSize: '1rem',
                        py: 1.5,
                      },
                      '& .MuiInputLabel-root': {
                        fontSize: '1rem',
                      }
                    }}
                  />
                ) : (
                  <TextField
                    fullWidth
                    label="Phone Number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    error={!!errors.phone}
                    helperText={errors.phone || 'Format: +251 9XX XXX XXX'}
                    disabled={loading}
                    placeholder="+251 911 234 567"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Phone color="primary" sx={{ fontSize: 20 }} />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 3,
                        fontSize: '1rem',
                        py: 1.5,
                      },
                      '& .MuiInputLabel-root': {
                        fontSize: '1rem',
                      }
                    }}
                  />
                )}
                
                <TextField
                  fullWidth
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  error={!!errors.password}
                  helperText={errors.password}
                  disabled={loading}
                  placeholder="Enter your password"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Lock color="primary" sx={{ fontSize: 20 }} />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowPassword(!showPassword)}
                          edge="end"
                          disabled={loading}
                          sx={{ mr: 0.5 }}
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 3,
                      fontSize: '1rem',
                      py: 1.5,
                    },
                    '& .MuiInputLabel-root': {
                      fontSize: '1rem',
                    }
                  }}
                />

                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        color="primary"
                        disabled={loading}
                        size="small"
                      />
                    }
                    label="Remember me"
                    sx={{ '& .MuiFormControlLabel-label': { fontSize: '0.9rem' } }}
                  />
                  <Link 
                    component={RouterLink} 
                    to="/forgot-password"
                    color="primary"
                    sx={{ 
                      textDecoration: 'none', 
                      '&:hover': { textDecoration: 'underline' },
                      fontSize: '0.9rem',
                      fontWeight: 500
                    }}
                  >
                    Forgot password?
                  </Link>
                </Box>

                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  size="large"
                  disabled={loading}
                  sx={{
                    py: 2,
                    borderRadius: 3,
                    textTransform: 'none',
                    fontWeight: 700,
                    fontSize: '1.1rem',
                    letterSpacing: 0.5,
                    background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
                    '&:hover': {
                      background: `linear-gradient(135deg, ${theme.palette.primary.dark}, ${theme.palette.primary.main})`,
                      transform: 'translateY(-1px)',
                      boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.3)}`,
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  {loading ? (
                    <>
                      <CircularProgress size={22} sx={{ mr: 1.5, color: 'white' }} />
                      Signing In...
                    </>
                  ) : (
                    'Sign In'
                  )}
                </Button>
              </Stack>
            </form>

            <Divider sx={{ my: 3 }}>
              <Typography variant="body2" color="text.secondary">
                OR
              </Typography>
            </Divider>

            <Stack spacing={2}>
              <Button
                fullWidth
                variant="outlined"
                size="large"
                startIcon={
                  <Box sx={{ width: 20, height: 20, bgcolor: '#4285F4', borderRadius: '50%' }} />
                }
                sx={{
                  py: 1.5,
                  borderRadius: 3,
                  textTransform: 'none',
                  fontWeight: 600,
                  borderColor: alpha(theme.palette.text.primary, 0.2),
                }}
              >
                Continue with Google
              </Button>
              
              <Button
                fullWidth
                variant="outlined"
                size="large"
                startIcon={
                  <Box sx={{ width: 20, height: 20, bgcolor: '#1877F2', borderRadius: '50%' }} />
                }
                sx={{
                  py: 1.5,
                  borderRadius: 3,
                  textTransform: 'none',
                  fontWeight: 600,
                  borderColor: alpha(theme.palette.text.primary, 0.2),
                }}
              >
                Continue with Facebook
              </Button>
            </Stack>

            <Box sx={{ textAlign: 'center', mt: 3 }}>
              <Typography variant="body2" color="text.secondary">
                Don't have an account?{' '}
                <Link 
                  component={RouterLink} 
                  to="/register"
                  color="primary"
                  fontWeight="600"
                  sx={{ textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
                >
                  Create Account
                </Link>
              </Typography>
            </Box>
          </Paper>

          {/* Footer Links */}
          <Box sx={{ textAlign: 'center', mt: 3 }}>
            <Stack 
              direction={{ xs: 'column', sm: 'row' }} 
              spacing={2} 
              justifyContent="center"
              alignItems="center"
            >
              <Link 
                href="#" 
                color="text.secondary" 
                variant="caption"
                sx={{ textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
              >
                Terms of Service
              </Link>
              <Typography variant="caption" color="text.secondary">•</Typography>
              <Link 
                href="#" 
                color="text.secondary" 
                variant="caption"
                sx={{ textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
              >
                Privacy Policy
              </Link>
              <Typography variant="caption" color="text.secondary">•</Typography>
              <Link 
                href="#" 
                color="text.secondary" 
                variant="caption"
                sx={{ textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
              >
                Help Center
              </Link>
            </Stack>
          </Box>
        </motion.div>
      </Container>

      {/* Success Snackbar */}
      <Snackbar
        open={showSuccess}
        autoHideDuration={3000}
        onClose={() => setShowSuccess(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert 
          onClose={() => setShowSuccess(false)} 
          severity="success"
          icon={<CheckCircle fontSize="inherit" />}
          sx={{ width: '100%' }}
        >
          Login successful! Redirecting to home...
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default LoginPage;