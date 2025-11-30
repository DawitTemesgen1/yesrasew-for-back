import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { QueryClient, QueryClientProvider } from 'react-query';
import { HelmetProvider } from 'react-helmet-async';
import { Toaster } from 'react-hot-toast';
import { Box, useMediaQuery } from '@mui/material';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SplashScreen from './components/SplashScreen';
import ErrorBoundary from './components/ErrorBoundary';
import HomePage from './pages/HomePage';
import ListingsPage from './pages/ListingsPage';
import ListingDetailPage from './pages/ListingDetailPage';
import AuthScreen from './pages/AuthScreen';
import ProfilePage from './pages/ProfilePage';
import TendersPage from './pages/TendersPage';
import JobsPage from './pages/JobsPage';
import HomesPage from './pages/HomesPage';
import CarsPage from './pages/CarsPage';
import FavoritesPage from './pages/FavoritesPage';
import PostAdPage from './pages/PostAdPage';
import SettingsPage from './pages/SettingsPage';
import DashboardPage from './pages/DashboardPage';
import PricingPage from './pages/PricingPage';
import ChatPage from './pages/ChatPage';
import NotificationsPage from './pages/NotificationsPage';
import AdminLogin from './pages/TestAdmin';
import ResponsiveAdminDashboard from './admin/ResponsiveAdminDashboard';
import { AuthProvider } from './contexts/AuthContext';

const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#B58E2A' },
    secondary: { main: '#D4AF37' },
    background: { default: '#F8F9FA', paper: '#FFFFFF' },
    text: { primary: '#2D3436', secondary: 'rgba(45, 52, 54, 0.8)' },
  },
  typography: {
    fontFamily: 'Poppins, sans-serif',
    h1: { fontWeight: 700 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 700 },
    h4: { fontWeight: 700 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 12 },
        contained: { color: '#FFF' }
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: { backgroundColor: '#FFFFFF', color: '#2D3436', boxShadow: 'none', borderBottom: '1px solid rgba(0,0,0,0.1)' },
      },
    },
  },
});

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#D4AF37' },
    secondary: { main: '#F2D377' },
    background: { default: '#121212', paper: '#1E1E1E' },
    text: { primary: '#FFFFFF', secondary: 'rgba(255, 255, 255, 0.8)' },
  },
  typography: { fontFamily: 'Poppins, sans-serif' },
  shape: { borderRadius: 12 },
});

const queryClient = new QueryClient();

function App() {
  const [activeTab, setActiveTab] = useState(0);
  const [themeMode, setThemeMode] = useState('light');
  const [showSplash, setShowSplash] = useState(true);
  const isMobile = useMediaQuery('(max-width:768px)');
  const theme = themeMode === 'light' ? lightTheme : darkTheme;

  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }

  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <AuthProvider>
            <Router>
              <AppContent activeTab={activeTab} setActiveTab={setActiveTab} themeMode={themeMode} setThemeMode={setThemeMode} isMobile={isMobile} />
            </Router>
            <Toaster position="top-right" />
          </AuthProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );
}

function AppContent({ activeTab, setActiveTab, themeMode, setThemeMode, isMobile }) {
  const location = useLocation();

  const isAdminPanel = location.pathname.startsWith('/admin-panel') || location.pathname.startsWith('/admin');

  if (isAdminPanel) {
    return (
      <Box className="App" sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Box component="main" sx={{ flexGrow: 1 }}>
          <ErrorBoundary>
            <Routes>
              <Route path="/admin-panel" element={<AdminLogin />} />
              <Route path="/admin-panel/dashboard" element={<ResponsiveAdminDashboard />} />
              <Route path="/admin-panel/*" element={<ResponsiveAdminDashboard />} />
              <Route path="/admin" element={<ResponsiveAdminDashboard />} />
              <Route path="/admin/*" element={<ResponsiveAdminDashboard />} />
            </Routes>
          </ErrorBoundary>
        </Box>
      </Box>
    );
  }

  return (
    <Box className="App" sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        themeMode={themeMode}
        setThemeMode={setThemeMode}
      />
      <Box component="main" sx={{ flexGrow: 1, mt: isMobile ? 0 : 0 }}>
        <ErrorBoundary>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/listings" element={<ListingsPage />} />
            <Route path="/listings/:id" element={<ListingDetailPage />} />
            <Route path="/tenders" element={<TendersPage />} />
            <Route path="/jobs" element={<JobsPage />} />
            <Route path="/homes" element={<HomesPage />} />
            <Route path="/cars" element={<CarsPage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
            <Route path="/listings/new" element={<PostAdPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/my-listings" element={<ProfilePage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/chat" element={<ChatPage />} />
            <Route path="/notifications" element={<NotificationsPage />} />
            <Route path="/login" element={<AuthScreen initialMode="login" />} />
            <Route path="/register" element={<AuthScreen initialMode="register" />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/auth" element={<AuthScreen />} />
          </Routes>
        </ErrorBoundary>
      </Box>
      {!isMobile && <Footer />}
    </Box>
  );
}

export default App;