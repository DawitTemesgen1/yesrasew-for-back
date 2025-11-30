import React, { useState, useEffect } from 'react';
import {
    Box,
    Container,
    Typography,
    Card,
    CardContent,
    CardActions,
    Button,
    Grid,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Chip,
    CircularProgress,
    useTheme
} from '@mui/material';
import { CheckCircle, Star } from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';
import apiService from '../services/api';
import toast from 'react-hot-toast';

const PricingPage = () => {
    const theme = useTheme();
    const { user, refreshUser } = useAuth();
    const [loadingPlan, setLoadingPlan] = useState(null);

    const plans = [
        {
            name: 'Free',
            price: '0 ETB',
            features: [
                'Post up to 3 listings',
                'Basic visibility',
                'Standard support'
            ],
            color: theme.palette.grey[500]
        },
        {
            name: 'Standard',
            price: '499 ETB',
            features: [
                'Post up to 10 listings',
                'Priority visibility',
                'Email support',
                'Analytics dashboard'
            ],
            recommended: true,
            color: theme.palette.primary.main
        },
        {
            name: 'Premium',
            price: '999 ETB',
            features: [
                'Unlimited listings',
                'Top of search results',
                '24/7 Priority support',
                'Advanced analytics',
                'Verified badge'
            ],
            color: theme.palette.secondary.main
        }
    ];

    const handlePlanSelect = async (plan) => {
        if (user?.subscription?.plan === plan.name) return;

        setLoadingPlan(plan.name);
        try {
            if (plan.name === 'Free') {
                await apiService.updateSubscription(plan.name);
                toast.success(`Successfully switched to ${plan.name} plan`);
                await refreshUser();
            } else {
                // Initialize payment
                const txRef = `tx-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
                const response = await apiService.initializePayment({
                    planName: plan.name,
                    amount: plan.price.replace(' ETB', ''),
                    txRef
                });

                if (response.checkoutUrl) {
                    window.location.href = response.checkoutUrl;
                } else {
                    // Fallback if no checkout URL (e.g. mock payment)
                    await apiService.updateSubscription(plan.name);
                    toast.success(`Successfully upgraded to ${plan.name} plan`);
                    await refreshUser();
                }
            }
        } catch (error) {
            toast.error(error.message || 'Failed to update plan');
        } finally {
            setLoadingPlan(null);
        }
    };

    return (
        <Container maxWidth="lg" sx={{ py: 8 }}>
            <Box textAlign="center" mb={8}>
                <Typography variant="h2" component="h1" gutterBottom fontWeight="bold">
                    Simple, Transparent Pricing
                </Typography>
                <Typography variant="h5" color="text.secondary">
                    Choose the plan that fits your needs
                </Typography>
            </Box>

            <Grid container spacing={4} alignItems="flex-end">
                {plans.map((plan) => (
                    <Grid item key={plan.name} xs={12} md={4}>
                        <Card
                            sx={{
                                height: '100%',
                                display: 'flex',
                                flexDirection: 'column',
                                position: 'relative',
                                border: plan.recommended ? `2px solid ${theme.palette.primary.main}` : 'none',
                                transform: plan.recommended ? 'scale(1.05)' : 'none',
                                transition: 'transform 0.3s ease-in-out',
                                '&:hover': {
                                    transform: plan.recommended ? 'scale(1.08)' : 'scale(1.03)',
                                    boxShadow: theme.shadows[10]
                                }
                            }}
                        >
                            {plan.recommended && (
                                <Chip
                                    label="Recommended"
                                    color="primary"
                                    sx={{
                                        position: 'absolute',
                                        top: 16,
                                        right: 16,
                                        fontWeight: 'bold'
                                    }}
                                />
                            )}
                            <CardContent sx={{ flexGrow: 1, p: 4 }}>
                                <Typography component="h2" variant="h4" color="text.primary" gutterBottom fontWeight="bold">
                                    {plan.name}
                                </Typography>
                                <Box sx={{ display: 'flex', alignItems: 'baseline', mb: 4 }}>
                                    <Typography component="h3" variant="h3" color="text.primary" fontWeight="bold">
                                        {plan.price}
                                    </Typography>
                                    <Typography variant="h6" color="text.secondary" sx={{ ml: 1 }}>
                                        /month
                                    </Typography>
                                </Box>
                                <List>
                                    {plan.features.map((feature) => (
                                        <ListItem key={feature} disableGutters>
                                            <ListItemIcon sx={{ minWidth: 40 }}>
                                                <CheckCircle color="primary" />
                                            </ListItemIcon>
                                            <ListItemText primary={feature} />
                                        </ListItem>
                                    ))}
                                </List>
                            </CardContent>
                            <CardActions sx={{ p: 4, pt: 0 }}>
                                <Button
                                    fullWidth
                                    variant={plan.recommended ? 'contained' : 'outlined'}
                                    size="large"
                                    onClick={() => handlePlanSelect(plan)}
                                    disabled={loadingPlan !== null || user?.subscription?.plan === plan.name}
                                    sx={{ py: 1.5 }}
                                >
                                    {loadingPlan === plan.name ? (
                                        <CircularProgress size={24} />
                                    ) : user?.subscription?.plan === plan.name ? (
                                        'Current Plan'
                                    ) : (
                                        'Choose Plan'
                                    )}
                                </Button>
                            </CardActions>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Container>
    );
};

export default PricingPage;
