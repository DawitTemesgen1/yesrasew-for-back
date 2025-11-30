import React from 'react';
import { Container, Grid, Typography, Link, Box, IconButton } from '@mui/material';
import { Facebook, Twitter, Instagram, Email, Phone, LocationOn } from '@mui/icons-material';

const Footer = () => {
  return (
    <Box component="footer" sx={{ bgcolor: 'background.paper', py: 6, borderTop: '1px solid #e0e0e0', mt: 'auto' }}>
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" color="primary" gutterBottom sx={{ fontWeight: 'bold' }}>Yesira Sew</Typography>
            <Typography variant="body2" color="text.secondary">
              Ethiopia's trusted classifieds platform. Buy, sell, and discover amazing deals in your community.
            </Typography>
            <Box sx={{ mt: 2 }}>
              <IconButton color="primary"><Facebook /></IconButton>
              <IconButton color="primary"><Twitter /></IconButton>
              <IconButton color="primary"><Instagram /></IconButton>
            </Box>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" color="text.primary" gutterBottom>Quick Links</Typography>
            <Box display="flex" flexDirection="column" gap={1}>
              <Link href="/" color="text.secondary" underline="hover">Home</Link>
              <Link href="/jobs" color="text.secondary" underline="hover">Jobs</Link>
              <Link href="/tenders" color="text.secondary" underline="hover">Tenders</Link>
            </Box>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" color="text.primary" gutterBottom>Contact</Typography>
            <Box display="flex" flexDirection="column" gap={1}>
              <Box display="flex" alignItems="center" gap={1}><Email fontSize="small" color="primary"/><Typography variant="body2">info@yesrasew.com</Typography></Box>
              <Box display="flex" alignItems="center" gap={1}><Phone fontSize="small" color="primary"/><Typography variant="body2">+251 911 234 567</Typography></Box>
              <Box display="flex" alignItems="center" gap={1}><LocationOn fontSize="small" color="primary"/><Typography variant="body2">Addis Ababa, Ethiopia</Typography></Box>
            </Box>
          </Grid>
        </Grid>
        <Box mt={5} pt={3} borderTop="1px solid #e0e0e0" textAlign="center">
          <Typography variant="body2" color="text.secondary">© {new Date().getFullYear()} Yesira Sew. All rights reserved.</Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;