// Smart Search with Suggestions Component
import React, { useState, useEffect, useRef } from 'react';
import {
  TextField, InputAdornment, IconButton, Box, List, ListItem, ListItemText,
  Paper, Typography, Chip, useTheme, alpha, ListItemIcon, Divider, Button
} from '@mui/material';
import {
  Search, History, TrendingUp, LocationOn, Close, FilterList
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import apiService from '../services/api';
import { useNavigate } from 'react-router-dom';

const SmartSearch = ({ onSearch, placeholder = "Search for anything..." }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const [trendingSearches, setTrendingSearches] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const searchRef = useRef(null);
  const suggestionTimeoutRef = useRef(null);

  useEffect(() => {
    fetchRecentSearches();
    fetchTrendingSearches();
  }, []);

  useEffect(() => {
    if (query.length > 2) {
      // Debounce search suggestions
      if (suggestionTimeoutRef.current) {
        clearTimeout(suggestionTimeoutRef.current);
      }
      
      suggestionTimeoutRef.current = setTimeout(() => {
        fetchSearchSuggestions(query);
      }, 300);
    } else {
      setSuggestions([]);
    }

    return () => {
      if (suggestionTimeoutRef.current) {
        clearTimeout(suggestionTimeoutRef.current);
      }
    };
  }, [query]);

  const fetchSearchSuggestions = async (searchQuery) => {
    setLoading(true);
    try {
      const response = await apiService.getSearchSuggestions(searchQuery);
      setSuggestions(response.data || []);
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  const fetchRecentSearches = async () => {
    try {
      const response = await apiService.getRecentSearches();
      setRecentSearches(response.data || []);
    } catch (error) {
    }
  };

  const fetchTrendingSearches = async () => {
    try {
      const response = await apiService.getTrendingSearches();
      setTrendingSearches(response.data || []);
    } catch (error) {
    }
  };

  const handleSearch = (searchQuery = query) => {
    if (searchQuery.trim()) {
      // Save to recent searches
      apiService.saveSearch({ query: searchQuery });
      
      // Execute search
      setQuery(searchQuery);
      setShowSuggestions(false);
      
      if (onSearch) {
        onSearch(searchQuery);
      } else {
        navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      }
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setQuery(suggestion.text || suggestion);
    handleSearch(suggestion.text || suggestion);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    } else if (e.key === 'Escape') {
      setShowSuggestions(false);
    }
  };

  const clearRecentSearches = async () => {
    try {
      await apiService.clearRecentSearches();
      setRecentSearches([]);
    } catch (error) {
    }
  };

  const getSuggestionIcon = (type) => {
    switch (type) {
      case 'listing': return <Search />;
      case 'category': return <FilterList />;
      case 'location': return <LocationOn />;
      case 'trending': return <TrendingUp />;
      default: return <Search />;
    }
  };

  const getSuggestionColor = (type) => {
    switch (type) {
      case 'trending': return 'warning';
      case 'recent': return 'info';
      case 'category': return 'primary';
      default: return 'default';
    }
  };

  return (
    <Box sx={{ position: 'relative', width: '100%' }}>
      <TextField
        fullWidth
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => setShowSuggestions(true)}
        onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
        onKeyPress={handleKeyPress}
        placeholder={placeholder}
        InputProps={{
          startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} />,
          endAdornment: query && (
            <IconButton
              size="small"
              onClick={() => setQuery('')}
              sx={{ mr: 1 }}
            >
              <Close />
            </IconButton>
          ),
        }}
        ref={searchRef}
        sx={{
          '& .MuiOutlinedInput-root': {
            borderRadius: 3,
          }
        }}
      />

      {/* Search Suggestions Dropdown */}
      <AnimatePresence>
        {showSuggestions && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <Paper
              elevation={8}
              sx={{
                position: 'absolute',
                top: '100%',
                left: 0,
                right: 0,
                zIndex: 1000,
                maxHeight: 400,
                overflow: 'auto',
                mt: 1,
                borderRadius: 2
              }}
            >
              {/* Search Suggestions */}
              {suggestions.length > 0 && (
                <Box>
                  <Typography variant="subtitle2" sx={{ p: 2, pb: 1 }}>
                    Suggestions
                  </Typography>
                  {suggestions.map((suggestion, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <ListItem
                        button
                        onClick={() => handleSuggestionClick(suggestion)}
                        sx={{ px: 2 }}
                      >
                        <ListItemIcon sx={{ minWidth: 40 }}>
                          {getSuggestionIcon(suggestion.type)}
                        </ListItemIcon>
                        <ListItemText
                          primary={suggestion.text}
                          secondary={suggestion.category || suggestion.description}
                        />
                        <Chip
                          label={suggestion.type}
                          color={getSuggestionColor(suggestion.type)}
                          size="small"
                          sx={{ fontSize: '0.7rem' }}
                        />
                      </ListItem>
                    </motion.div>
                  ))}
                  <Divider />
                </Box>
              )}

              {/* Recent Searches */}
              {recentSearches.length > 0 && (
                <Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', px: 2, py: 1 }}>
                    <Typography variant="subtitle2" sx={{ flexGrow: 1 }}>
                      Recent Searches
                    </Typography>
                    <Button
                      size="small"
                      onClick={clearRecentSearches}
                      sx={{ fontSize: '0.7rem' }}
                    >
                      Clear
                    </Button>
                  </Box>
                  {recentSearches.slice(0, 3).map((search, index) => (
                    <motion.div
                      key={search.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <ListItem
                        button
                        onClick={() => handleSuggestionClick(search.query)}
                        sx={{ px: 2 }}
                      >
                        <ListItemIcon sx={{ minWidth: 40 }}>
                          <History color="info" />
                        </ListItemIcon>
                        <ListItemText primary={search.query} />
                        <Typography variant="caption" color="text.secondary">
                          {formatTime(search.created_at)}
                        </Typography>
                      </ListItem>
                    </motion.div>
                  ))}
                  <Divider />
                </Box>
              )}

              {/* Trending Searches */}
              {trendingSearches.length > 0 && (
                <Box>
                  <Typography variant="subtitle2" sx={{ p: 2, pb: 1 }}>
                    🔥 Trending Now
                  </Typography>
                  {trendingSearches.slice(0, 3).map((trend, index) => (
                    <motion.div
                      key={trend.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <ListItem
                        button
                        onClick={() => handleSuggestionClick(trend.query)}
                        sx={{ px: 2 }}
                      >
                        <ListItemIcon sx={{ minWidth: 40 }}>
                          <TrendingUp color="warning" />
                        </ListItemIcon>
                        <ListItemText
                          primary={trend.query}
                          secondary={`${trend.search_count} searches`}
                        />
                        <Chip
                          label="Trending"
                          color="warning"
                          size="small"
                          sx={{ fontSize: '0.7rem' }}
                        />
                      </ListItem>
                    </motion.div>
                  ))}
                </Box>
              )}

              {/* Loading State */}
              {loading && (
                <Box sx={{ p: 3, textAlign: 'center' }}>
                  <Typography variant="body2" color="text.secondary">
                    Searching...
                  </Typography>
                </Box>
              )}

              {/* No Results */}
              {!loading && suggestions.length === 0 && recentSearches.length === 0 && trendingSearches.length === 0 && query.length > 2 && (
                <Box sx={{ p: 3, textAlign: 'center' }}>
                  <Typography variant="body2" color="text.secondary">
                    No suggestions found
                  </Typography>
                </Box>
              )}
            </Paper>
          </motion.div>
        )}
      </AnimatePresence>
    </Box>
  );
};

const formatTime = (date) => {
  const now = new Date();
  const searchTime = new Date(date);
  const diffInMinutes = Math.floor((now - searchTime) / (1000 * 60));
  
  if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
  if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
  return `${Math.floor(diffInMinutes / 1440)}d ago`;
};

export default SmartSearch;
