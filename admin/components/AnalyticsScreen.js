import React from 'react';
import {
  Box, Grid, Card, CardContent, Typography, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, Chip
} from '@mui/material';
import {
  TrendingUp, People
} from '@mui/icons-material';

const AnalyticsScreen = ({ t }) => {
  const categoryData = [
    { category: 'Cars', listings: 189, views: 45678, conversion: '8.5%' },
    { category: 'Jobs', listings: 267, views: 34234, conversion: '12.3%' },
    { category: 'Homes', listings: 156, views: 28901, conversion: '6.7%' },
    { category: 'Tender', listings: 45, views: 12345, conversion: '15.2%' },
    { category: 'Home', listings: 32, views: 8765, conversion: '9.8%' }
  ];

  const topListings = [
    { title: 'Luxury Villa in Bole', category: 'Homes', views: 12345, inquiries: 234, conversion: '1.9%', revenue: 'ETB 450,000' },
    { title: 'Toyota Land Cruiser 2023', category: 'Cars', views: 9876, inquiries: 156, conversion: '1.6%', revenue: 'ETB 2,100,000' },
    { title: 'Senior Developer Position', category: 'Jobs', views: 8765, inquiries: 321, conversion: '3.7%', revenue: 'ETB 75,000' },
    { title: 'Construction Tender - Road Project', category: 'Tender', views: 6543, inquiries: 89, conversion: '1.4%', revenue: 'ETB 5,000,000' }
  ];

  return (
    <Box>
      <Grid container spacing={3}>
        {/* Revenue Chart */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                {t('revenueAnalytics')}
              </Typography>
              <Box sx={{ height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'grey.100', borderRadius: 1 }}>
                <Box sx={{ textAlign: 'center' }}>
                  <TrendingUp sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                  <Typography variant="h4" color="primary.main" gutterBottom>
                    ETB 2,456,789
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {t('totalRevenue')} - {t('last30Days')}
                  </Typography>
                  <Typography variant="body2" color="success.main" sx={{ mt: 1 }}>
                    ↑ 23.5% {t('fromLastMonth')}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        
        {/* Quick Stats */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                {t('quickStats')}
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="body2">{t('avgListingPrice')}</Typography>
                  <Typography variant="h6" color="primary.main">ETB 25,000</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="body2">{t('conversionRate')}</Typography>
                  <Typography variant="h6" color="success.main">12.5%</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="body2">{t('activeCategories')}</Typography>
                  <Typography variant="h6" color="info.main">8</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="body2">{t('avgTimeOnSite')}</Typography>
                  <Typography variant="h6" color="warning.main">4m 32s</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="body2">{t('bounceRate')}</Typography>
                  <Typography variant="h6" color="error.main">32.4%</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* User Growth */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                {t('userGrowth')}
              </Typography>
              <Box sx={{ height: 250, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'grey.100', borderRadius: 1 }}>
                <Box sx={{ textAlign: 'center' }}>
                  <People sx={{ fontSize: 48, color: 'success.main', mb: 2 }} />
                  <Typography variant="h4" color="success.main" gutterBottom>
                    15,234
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {t('totalUsers')} - {t('last30Days')}
                  </Typography>
                  <Typography variant="body2" color="success.main" sx={{ mt: 1 }}>
                    ↑ 18.2% {t('fromLastMonth')}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Category Performance */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                {t('categoryPerformance')}
              </Typography>
              <Box sx={{ height: 250, overflow: 'auto' }}>
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>{t('category')}</TableCell>
                        <TableCell>{t('listings')}</TableCell>
                        <TableCell>{t('views')}</TableCell>
                        <TableCell>{t('conversion')}</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {categoryData.map((cat, i) => (
                        <TableRow key={i}>
                          <TableCell>{cat.category}</TableCell>
                          <TableCell>{cat.listings}</TableCell>
                          <TableCell>{cat.views.toLocaleString()}</TableCell>
                          <TableCell>
                            <Chip size="small" label={cat.conversion} color="success" />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Top Performing Listings */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                {t('topPerformingListings')}
              </Typography>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>{t('title')}</TableCell>
                      <TableCell>{t('category')}</TableCell>
                      <TableCell>{t('views')}</TableCell>
                      <TableCell>{t('inquiries')}</TableCell>
                      <TableCell>{t('conversionRate')}</TableCell>
                      <TableCell>{t('revenue')}</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {topListings.map((listing, i) => (
                      <TableRow key={i}>
                        <TableCell>
                          <Typography variant="body2" fontWeight="medium">
                            {listing.title}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Chip size="small" label={listing.category} />
                        </TableCell>
                        <TableCell>{listing.views.toLocaleString()}</TableCell>
                        <TableCell>{listing.inquiries}</TableCell>
                        <TableCell>
                          <Chip size="small" label={listing.conversion} color="success" />
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" color="success.main" fontWeight="medium">
                            {listing.revenue}
                          </Typography>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AnalyticsScreen;
