// Live Activity Indicators Component
import React, { useState, useEffect } from 'react';
import {
  Box, Typography, Chip, Avatar, Tooltip, Badge
} from '@mui/material';
import {
  Visibility, People, TrendingUp, AccessTime, LocationOn
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const LiveActivityIndicators = ({ listing }) => {
  const [viewers, setViewers] = useState(0);
  const [recentViews, setRecentViews] = useState(0);
  const [trending, setTrending] = useState(false);

  useEffect(() => {
    // Simulate real-time data (in production, this would come from WebSocket or API)
    const simulateLiveActivity = () => {
      setViewers(Math.floor(Math.random() * 10) + 1);
      setRecentViews(Math.floor(Math.random() * 50) + 10);
      setTrending(Math.random() > 0.7);
    };

    simulateLiveActivity();
    const interval = setInterval(simulateLiveActivity, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, [listing.id]);

  const getActivityLevel = () => {
    if (viewers > 7) return { level: 'High', color: 'success' };
    if (viewers > 3) return { level: 'Medium', color: 'warning' };
    return { level: 'Low', color: 'default' };
  };

  const activityLevel = getActivityLevel();

  return (
    <Box sx={{ mb: 2 }}>
      <Typography variant="subtitle2" sx={{ mb: 1, display: 'flex', alignItems: 'center' }}>
        <Visibility sx={{ mr: 1, fontSize: 20 }} />
        Live Activity
      </Typography>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, alignItems: 'center' }}>
        {/* Current Viewers */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
        >
          <Tooltip title="People viewing this right now">
            <Chip
              icon={<People />}
              label={`${viewers} viewing`}
              color={activityLevel.color}
              variant="outlined"
              size="small"
              sx={{ fontSize: '0.75rem' }}
            />
          </Tooltip>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
        >
          <Tooltip title="Views in the last hour">
            <Chip
              icon={<TrendingUp />}
              label={`${recentViews} recent views`}
              color="info"
              variant="outlined"
              size="small"
              sx={{ fontSize: '0.75rem' }}
            />
          </Tooltip>
        </motion.div>

        {/* Trending Badge */}
        {trending && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
          >
            <Tooltip title="This listing is trending!">
              <Chip
                label="🔥 Trending"
                color="error"
                variant="filled"
                size="small"
                sx={{ fontSize: '0.75rem', fontWeight: 'bold' }}
              />
            </Tooltip>
          </motion.div>
        )}

        {/* Activity Level */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, delay: 0.3 }}
        >
          <Tooltip title={`Activity level: ${activityLevel.level}`}>
            <Chip
              label={`${activityLevel.level} activity`}
              color={activityLevel.color}
              variant="outlined"
              size="small"
              sx={{ fontSize: '0.75rem' }}
            />
          </Tooltip>
        </motion.div>
      </Box>

      {/* Activity Message */}
      {viewers > 5 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
            ⚡ {viewers} people are viewing this right now - act fast!
          </Typography>
        </motion.div>
      )}

      {/* Location Indicator */}
      {listing.location && (
        <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
          <LocationOn sx={{ fontSize: 14, mr: 0.5, color: 'text.secondary' }} />
          <Typography variant="caption" color="text.secondary">
            Popular in {listing.location}
          </Typography>
        </Box>
      )}
    </Box>
  );
};

// Live User Avatars Component
export const LiveUserAvatars = ({ count = 3 }) => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // Generate random user avatars
    const generateUsers = () => {
      const names = ['Abebe', 'Tigist', 'Dawit', 'Sara', 'Mekonnen', 'Hanna'];
      const initials = names.map(name => name.charAt(0));
      
      return Array.from({ length: count }, (_, i) => ({
        id: i,
        name: names[i % names.length],
        initial: initials[i % initials.length],
        color: ['primary', 'secondary', 'success', 'warning', 'error', 'info'][i % 6]
      }));
    };

    setUsers(generateUsers());
  }, [count]);

  return (
    <Box sx={{ display: 'flex', alignItems: 'center' }}>
      {users.map((user, index) => (
        <motion.div
          key={user.id}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: index * 0.1 }}
          style={{ marginLeft: index > 0 ? -8 : 0 }}
        >
          <Tooltip title={user.name}>
            <Avatar
              sx={{
                width: 32,
                height: 32,
                fontSize: '0.75rem',
                bgcolor: `${user.color}.main`,
                border: '2px solid white'
              }}
            >
              {user.initial}
            </Avatar>
          </Tooltip>
        </motion.div>
      ))}
      
      {count > 3 && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Tooltip title={`${count - 3} more viewers`}>
            <Avatar
              sx={{
                width: 32,
                height: 32,
                fontSize: '0.75rem',
                bgcolor: 'grey.300',
                color: 'text.primary',
                border: '2px solid white',
                marginLeft: -8
              }}
            >
              +{count - 3}
            </Avatar>
          </Tooltip>
        </motion.div>
      )}
    </Box>
  );
};

// Real-time Price Updates Component
export const RealTimePriceUpdates = ({ listing }) => {
  const [priceHistory, setPriceHistory] = useState([]);
  const [lastUpdate, setLastUpdate] = useState(null);

  useEffect(() => {
    // Simulate price history (in production, this would come from API)
    const mockPriceHistory = [
      { price: listing.price, timestamp: new Date(), type: 'current' }
    ];

    if (listing.original_price && listing.original_price > listing.price) {
      mockPriceHistory.unshift({
        price: listing.original_price,
        timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
        type: 'original'
      });
    }

    setPriceHistory(mockPriceHistory);
    setLastUpdate(new Date());
  }, [listing]);

  const hasPriceDrop = listing.original_price && listing.original_price > listing.price;
  const dropPercentage = hasPriceDrop 
    ? ((listing.original_price - listing.price) / listing.original_price * 100).toFixed(1)
    : 0;

  return (
    <Box sx={{ mb: 2 }}>
      <Typography variant="subtitle2" sx={{ mb: 1, display: 'flex', alignItems: 'center' }}>
        <TrendingUp sx={{ mr: 1, fontSize: 20 }} />
        Price Activity
      </Typography>

      {hasPriceDrop && (
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
        >
          <Box sx={{ 
            p: 1.5, 
            bgcolor: 'success.light', 
            borderRadius: 1, 
            mb: 1,
            border: 1,
            borderColor: 'success.main'
          }}>
            <Typography variant="body2" color="success.dark" sx={{ fontWeight: 'bold' }}>
              📉 Price dropped by {dropPercentage}%!
            </Typography>
            <Typography variant="caption" color="success.dark">
              Save {(listing.original_price - listing.price).toLocaleString()} ETB
            </Typography>
          </Box>
        </motion.div>
      )}

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <Typography variant="body2" color="text.secondary">
          Last updated:
        </Typography>
        <Typography variant="caption" color="primary">
          {lastUpdate ? formatTime(lastUpdate) : 'Just now'}
        </Typography>
      </Box>
    </Box>
  );
};

const formatTime = (date) => {
  const now = new Date();
  const diffInMinutes = Math.floor((now - date) / (1000 * 60));
  
  if (diffInMinutes < 1) return 'Just now';
  if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
  return `${Math.floor(diffInMinutes / 60)}h ago`;
};

export default LiveActivityIndicators;
