import React, { useState } from 'react';
import {
  Container, Paper, Typography, TextField, Button, Box, Link, Divider,
  CircularProgress, useTheme, Stack, IconButton, InputAdornment,
  Alert, Snackbar, ToggleButton, ToggleButtonGroup, FormControlLabel, Checkbox,
  Grid, Card, OutlinedInput, InputLabel, FormControl, FormHelperText
} from '@mui/material';
import {
  Visibility, VisibilityOff, Email, Lock, ArrowBack, CheckCircle, Phone,
  Business, Person, Sms, Timer, ExpandMore, ExpandLess, Link as LinkIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { alpha } from '@mui/material/styles';
import apiService from '../services/api';

const AuthScreen = ({ initialMode = 'login' }) => {
  const navigate = useNavigate();
  const theme = useTheme();
  const [isLogin, setIsLogin] = useState(initialMode === 'login');
  const [authType, setAuthType] = useState('email');
  const [accountType, setAccountType] = useState('individual');
  const [showPassword, setShowPassword] = useState(true);
  const [showOptionalFields, setShowOptionalFields] = useState(false);
  const [showOtpInput, setShowOtpInput] = useState(false);
  const [otpCountdown, setOtpCountdown] = useState(0);
  const [canResendOtp, setCanResendOtp] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);
  const [otpIdentifier, setOtpIdentifier] = useState('');

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    otp: '',
    companyName: '',
    companyRole: '',
    website: ''
  });

  const startOtpTimer = () => {
    setOtpCountdown(60);
    setCanResendOtp(false);

    const interval = setInterval(() => {
      setOtpCountdown(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          setCanResendOtp(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!isLogin && !showOtpInput) {
      if (!formData.fullName.trim()) {
        newErrors.fullName = 'Full name is required';
      }

      if (accountType === 'company') {
        if (!formData.companyName.trim()) {
          newErrors.companyName = 'Company name is required';
        }
        if (!formData.companyRole.trim()) {
          newErrors.companyRole = 'Your role is required';
        }
      }
    }

    if (!showOtpInput) {
      if (authType === 'email') {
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

      if (!isLogin && !showOtpInput) {
        if (!formData.confirmPassword.trim()) {
          newErrors.confirmPassword = 'Please confirm your password';
        } else if (formData.password !== formData.confirmPassword) {
          newErrors.confirmPassword = 'Passwords do not match';
        }
      }
    } else {
      if (!formData.otp.trim()) {
        newErrors.otp = 'OTP code is required';
      } else if (formData.otp.length !== 6) {
        newErrors.otp = 'OTP must be 6 digits';
      }
    }

    if (!isLogin && !showOtpInput && !termsAccepted) {
      newErrors.terms = 'You must agree to the terms and conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setLoading(true);
    
    try {
      if (!isLogin && !showOtpInput) {
        // Registration
        const userData = {
          full_name: formData.fullName,
          password: formData.password,
          account_type: accountType,
        };

        // Add email or phone based on auth type
        if (authType === 'email') {
          userData.email = formData.email;
        } else {
          userData.phone_number = formData.phone;
        }

        // Add company fields if company account
        if (accountType === 'company') {
          userData.company_name = formData.companyName;
          userData.company_role = formData.companyRole;
        }

        // Add optional fields
        if (showOptionalFields) {
          if (formData.website) {
            userData.website = formData.website;
          }
        }

        const response = await apiService.register(userData);
        
        // If phone registration, show OTP input
        if (authType === 'phone' && !response.token) {
          const identifier = formData.phone;
          setOtpIdentifier(identifier);
          setShowOtpInput(true);
          startOtpTimer();
          toast.success('OTP sent to your phone!');
          return;
        }
        
        // Email registration successful or auto-login
        setShowSuccess(true);
        toast.success('Account created successfully!');
        
        setTimeout(() => {
          navigate('/');
        }, 1500);
        
      } else if (showOtpInput) {
        // OTP Verification
        if (!otpIdentifier) {
          toast.error('Identifier not found. Please try again.');
          setShowOtpInput(false);
          return;
        }
        
        const response = await apiService.verifyOtp(otpIdentifier, formData.otp);
        
        setShowSuccess(true);
        toast.success('Phone number verified successfully!');
        
        setTimeout(() => {
          navigate('/');
        }, 1500);
        
      } else {
        // Login
        const credentials = {
          password: formData.password,
        };

        // Add email or phone based on auth type
        if (authType === 'email') {
          credentials.email = formData.email;
        } else {
          credentials.phone_number = formData.phone;
        }

        const response = await apiService.login(credentials);
        
        setShowSuccess(true);
        toast.success('Login successful!');
        
        setTimeout(() => {
          navigate('/');
        }, 1500);
      }
    } catch (error) {
      toast.error(error.message || 'Authentication failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const toggleForm = () => {
    setIsLogin(!isLogin);
    setErrors({});
    setShowOtpInput(false);
    setOtpCountdown(0);
    setOtpIdentifier('');
  };

  const resendOtp = async () => {
    if (!canResendOtp || loading) return;
    setLoading(true);
    
    try {
      await apiService.resendOtp(otpIdentifier);
      startOtpTimer();
      toast.success('OTP resent successfully!');
    } catch (error) {
      toast.error(error.message || 'Failed to resend OTP. Please try again.');
    } finally {
      setLoading(false);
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
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </Typography>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="sm" sx={{ pt: 8, pb: 8, position: 'relative', zIndex: 1 }}>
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
                {isLogin ? 'Sign In' : 'Create Account'}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {isLogin ? 'Welcome back to Yesira Sew - Quality Gold' : 'Join Yesira Sew - Quality Gold'}
              </Typography>
            </Box>

            <form onSubmit={handleSubmit}>
              <Stack spacing={3}>
                {/* Email/Phone Toggle */}
                <Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom sx={{ textAlign: 'center', mb: 2 }}>
                    Choose your authentication method
                  </Typography>
                  <Stack direction="row" spacing={1}>
                    <Button
                      variant={authType === 'email' ? 'contained' : 'outlined'}
                      onClick={() => {
                        setAuthType('email');
                        setErrors({});
                        setShowOtpInput(false);
                        setOtpCountdown(0);
                        setOtpIdentifier('');
                      }}
                      sx={{ flex: 1, py: 2 }}
                    >
                      Email
                    </Button>
                    <Button
                      variant={authType === 'phone' ? 'contained' : 'outlined'}
                      onClick={() => {
                        setAuthType('phone');
                        setErrors({});
                        setShowOtpInput(false);
                        setOtpCountdown(0);
                        setOtpIdentifier('');
                      }}
                      sx={{ flex: 1, py: 2 }}
                    >
                      Phone
                    </Button>
                  </Stack>
                </Box>

                {/* Registration Fields */}
                {!isLogin && !showOtpInput && (
                  <>
                    {/* Full Name */}
                    <TextField
                      fullWidth
                      label="Full Name"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      error={!!errors.fullName}
                      helperText={errors.fullName}
                      disabled={loading}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Person color="primary" />
                          </InputAdornment>
                        ),
                      }}
                    />

                    {/* Account Type Selection */}
                    <Box>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        Account Type
                      </Typography>
                      <Grid container spacing={2}>
                        <Grid item xs={6}>
                          <Card
                            onClick={() => setAccountType('individual')}
                            sx={{
                              p: 2,
                              textAlign: 'center',
                              cursor: 'pointer',
                              border: accountType === 'individual' ? `2px solid ${theme.palette.primary.main}` : `1px solid ${theme.palette.divider}`,
                              bgcolor: accountType === 'individual' ? alpha(theme.palette.primary.main, 0.1) : 'background.paper',
                              '&:hover': { bgcolor: alpha(theme.palette.action.hover, 0.04) }
                            }}
                          >
                            <Person sx={{ fontSize: 32, color: accountType === 'individual' ? 'primary.main' : 'text.secondary', mb: 1 }} />
                            <Typography variant="subtitle2" fontWeight="bold">
                              Individual
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              Personal account
                            </Typography>
                          </Card>
                        </Grid>
                        <Grid item xs={6}>
                          <Card
                            onClick={() => setAccountType('company')}
                            sx={{
                              p: 2,
                              textAlign: 'center',
                              cursor: 'pointer',
                              border: accountType === 'company' ? `2px solid ${theme.palette.primary.main}` : `1px solid ${theme.palette.divider}`,
                              bgcolor: accountType === 'company' ? alpha(theme.palette.primary.main, 0.1) : 'background.paper',
                              '&:hover': { bgcolor: alpha(theme.palette.action.hover, 0.04) }
                            }}
                          >
                            <Business sx={{ fontSize: 32, color: accountType === 'company' ? 'primary.main' : 'text.secondary', mb: 1 }} />
                            <Typography variant="subtitle2" fontWeight="bold">
                              Company
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              Business account
                            </Typography>
                          </Card>
                        </Grid>
                      </Grid>
                    </Box>

                    {/* Company Fields */}
                    {accountType === 'company' && (
                      <AnimatePresence>
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <Stack spacing={2}>
                            <TextField
                              fullWidth
                              label="Company Name"
                              value={formData.companyName}
                              onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                              error={!!errors.companyName}
                              helperText={errors.companyName}
                              disabled={loading}
                              InputProps={{
                                startAdornment: (
                                  <InputAdornment position="start">
                                    <Business color="primary" />
                                  </InputAdornment>
                                ),
                              }}
                            />
                            <TextField
                              fullWidth
                              label="Your Role"
                              value={formData.companyRole}
                              onChange={(e) => setFormData({ ...formData, companyRole: e.target.value })}
                              error={!!errors.companyRole}
                              helperText={errors.companyRole}
                              placeholder="e.g., CEO, Manager, HR"
                              disabled={loading}
                            />
                          </Stack>
                        </motion.div>
                      </AnimatePresence>
                    )}
                  </>
                )}

                {/* Email/Phone Field */}
                {!showOtpInput && (
                  authType === 'email' ? (
                    <TextField
                      fullWidth
                      label="Email Address"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      error={!!errors.email}
                      helperText={errors.email}
                      disabled={loading}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Email color="primary" />
                          </InputAdornment>
                        ),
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
                            <Phone color="primary" />
                          </InputAdornment>
                        ),
                      }}
                    />
                  )
                )}

                {/* OTP Section */}
                {showOtpInput && (
                  <AnimatePresence>
                    <motion.div
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Box sx={{
                        p: 2,
                        bgcolor: alpha(theme.palette.primary.main, 0.1),
                        borderRadius: 2,
                        border: `1px solid ${alpha(theme.palette.primary.main, 0.3)}`
                      }}>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <Sms color="primary" />
                          <Typography variant="body2">
                            OTP sent to {otpIdentifier}
                          </Typography>
                        </Stack>
                        {otpCountdown > 0 && (
                          <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1 }}>
                            <Timer sx={{ fontSize: 16, color: 'text.secondary' }} />
                            <Typography variant="caption" color="text.secondary">
                              Resend in {otpCountdown}s
                            </Typography>
                          </Stack>
                        )}
                      </Box>

                      <TextField
                        fullWidth
                        label="OTP Code"
                        value={formData.otp}
                        onChange={(e) => setFormData({ ...formData, otp: e.target.value })}
                        error={!!errors.otp}
                        helperText={errors.otp}
                        disabled={loading}
                        placeholder="Enter 6-digit code"
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <Lock color="primary" />
                            </InputAdornment>
                          ),
                          endAdornment: (
                            <InputAdornment position="end">
                              <Button
                                onClick={resendOtp}
                                disabled={!canResendOtp || loading}
                                size="small"
                              >
                                {loading ? <CircularProgress size={16} /> : 'Resend'}
                              </Button>
                            </InputAdornment>
                          ),
                        }}
                      />
                    </motion.div>
                  </AnimatePresence>
                )}

                {/* Password Field */}
                {!showOtpInput && (
                  <>
                    <TextField
                      fullWidth
                      label="Password"
                      type={showPassword ? 'text' : 'password'}
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      error={!!errors.password}
                      helperText={errors.password}
                      disabled={loading}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Lock color="primary" />
                          </InputAdornment>
                        ),
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              onClick={() => setShowPassword(!showPassword)}
                              edge="end"
                              disabled={loading}
                            >
                              {showPassword ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                    />

                    {/* Confirm Password */}
                    {!isLogin && (
                      <TextField
                        fullWidth
                        label="Confirm Password"
                        type={showPassword ? 'text' : 'password'}
                        value={formData.confirmPassword}
                        onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                        error={!!errors.confirmPassword}
                        helperText={errors.confirmPassword}
                        disabled={loading}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <Lock color="primary" />
                            </InputAdornment>
                          ),
                        }}
                      />
                    )}
                  </>
                )}

                {/* Optional Fields */}
                    {!isLogin && (
                      <Box>
                        <Button
                          onClick={() => setShowOptionalFields(!showOptionalFields)}
                          startIcon={showOptionalFields ? <ExpandLess /> : <ExpandMore />}
                          sx={{ textTransform: 'none' }}
                        >
                          Additional Details
                        </Button>

                        <AnimatePresence>
                          {showOptionalFields && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.3 }}
                            >
                              <Stack spacing={2} sx={{ mt: 2 }}>
                                <TextField
                                  fullWidth
                                  label="Company Name (Optional)"
                                  value={formData.companyName}
                                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                                  disabled={loading}
                                  InputProps={{
                                    startAdornment: (
                                      <InputAdornment position="start">
                                        <Business color="primary" />
                                      </InputAdornment>
                                    ),
                                  }}
                                />
                                <TextField
                                  fullWidth
                                  label="Website (Optional)"
                                  value={formData.website}
                                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                                  disabled={loading}
                                  InputProps={{
                                    startAdornment: (
                                      <InputAdornment position="start">
                                        <LinkIcon color="primary" />
                                      </InputAdornment>
                                    ),
                                  }}
                                />
                              </Stack>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </Box>
                    )}

                    {/* Terms Checkbox */}
                    {!isLogin && (
                      <React.Fragment>
                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={termsAccepted}
                              onChange={(e) => setTermsAccepted(e.target.checked)}
                              color="primary"
                              disabled={loading}
                            />
                          }
                          label={
                            <Typography variant="body2">
                              I agree to the{' '}
                              <Link href="#" color="primary" sx={{ textDecoration: 'none' }}>
                                Terms and Conditions
                              </Link>
                            </Typography>
                          }
                        />
                        {errors.terms && (
                          <Typography variant="caption" color="error">
                            {errors.terms}
                          </Typography>
                        )}
                      </React.Fragment>
                    )}

                    {/* Submit Button */}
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
                          {showOtpInput ? 'Verifying...' : isLogin ? 'Signing In...' : 'Creating Account...'}
                        </>
                      ) : (
                        showOtpInput ? 'Verify OTP' : (isLogin ? 'Sign In' : 'Create Account')
                      )}
                    </Button>

                    {/* Switch Auth Mode */}
                    {!showOtpInput && (
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="body2" color="text.secondary">
                          {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
                          <Link
                            component="button"
                            type="button"
                            onClick={toggleForm}
                            color="primary"
                            fontWeight="600"
                            sx={{ textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
                          >
                            {isLogin ? 'Create Account' : 'Sign In'}
                          </Link>
                        </Typography>
                      </Box>
                    )}

                    {/* Forgot Password */}
                    {isLogin && !showOtpInput && (
                      <Box sx={{ textAlign: 'center' }}>
                        <Link
                          component="button"
                          type="button"
                          onClick={() => navigate('/forgot-password')}
                          color="primary"
                          sx={{ textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
                        >
                          Forgot Password?
                        </Link>
                      </Box>
                    )}
                  </Stack>
            </form>
          </Paper>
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
          {isLogin ? 'Login successful! Redirecting...' : 'Account created successfully!'}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default AuthScreen;
