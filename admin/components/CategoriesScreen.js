import React, { useState } from 'react';
import {
  Box, Grid, Card, CardContent, Typography, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, Button, Chip,
  TextField, FormControl, InputLabel, Select, MenuItem, IconButton,
  Switch, FormControlLabel, Dialog, DialogTitle, DialogContent,
  DialogActions, Avatar, Badge
} from '@mui/material';
import {
  Search, Refresh, Visibility, Edit, Delete, CheckCircle, Cancel,
  Add, Category, Home, DirectionsCar, Work, Assignment,
  TrendingUp, Devices, ShoppingBag, LocalOffer, Business,
  School, Spa, Build, Restaurant, Pets, MoreHoriz
} from '@mui/icons-material';

const CategoriesScreen = ({ t, handleRefresh, refreshing, searchTerm, setSearchTerm, filterStatus, setFilterStatus }) => {
  const [selectedItems, setSelectedItems] = useState([]);
  const [addCategoryDialog, setAddCategoryDialog] = useState(false);
  const [editCategoryDialog, setEditCategoryDialog] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);

  const categories = [
    // Core Categories
    {
      id: 1,
      name: 'Real Estate',
      type: 'homes',
      description: 'Homes, apartments, and commercial properties',
      listings: 245,
      status: 'active',
      views: 12500,
      icon: 'home',
      color: '#2196F3',
      featured: true,
      order: 1,
      created_at: '2024-01-01',
      updated_at: '2024-01-15'
    },
    {
      id: 2,
      name: 'Vehicles',
      type: 'cars',
      description: 'Cars, motorcycles, and automotive parts',
      listings: 189,
      status: 'active',
      views: 8900,
      icon: 'directions_car',
      color: '#4CAF50',
      featured: true,
      order: 2,
      created_at: '2024-01-01',
      updated_at: '2024-01-14'
    },
    {
      id: 3,
      name: 'Jobs',
      type: 'jobs',
      description: 'Employment opportunities and career services',
      listings: 312,
      status: 'active',
      views: 15600,
      icon: 'work',
      color: '#FF9800',
      featured: true,
      order: 3,
      created_at: '2024-01-01',
      updated_at: '2024-01-13'
    },
    {
      id: 4,
      name: 'Tenders',
      type: 'tenders',
      description: 'Government and private tender opportunities',
      listings: 89,
      status: 'active',
      views: 6700,
      icon: 'assignment',
      color: '#9C27B0',
      featured: true,
      order: 4,
      created_at: '2024-01-01',
      updated_at: '2024-01-12'
    },
    // Additional Categories
    {
      id: 5,
      name: 'Electronics',
      type: 'electronics',
      description: 'Gadgets, computers, and electronic devices',
      listings: 156,
      status: 'active',
      views: 8900,
      icon: 'devices',
      color: '#F44336',
      featured: false,
      order: 5,
      created_at: '2024-01-02',
      updated_at: '2024-01-11'
    },
    {
      id: 6,
      name: 'Services',
      type: 'services',
      description: 'Professional and personal services',
      listings: 98,
      status: 'active',
      views: 4500,
      icon: 'build',
      color: '#795548',
      featured: false,
      order: 6,
      created_at: '2024-01-02',
      updated_at: '2024-01-10'
    },
    {
      id: 7,
      name: 'Fashion',
      type: 'fashion',
      description: 'Clothing, accessories, and personal care',
      listings: 234,
      status: 'active',
      views: 11200,
      icon: 'shopping_bag',
      color: '#E91E63',
      featured: false,
      order: 7,
      created_at: '2024-01-03',
      updated_at: '2024-01-09'
    },
    {
      id: 8,
      name: 'Education',
      type: 'education',
      description: 'Learning materials and educational services',
      listings: 67,
      status: 'inactive',
      views: 3400,
      icon: 'school',
      color: '#009688',
      featured: false,
      order: 8,
      created_at: '2024-01-03',
      updated_at: '2024-01-08'
    },
    {
      id: 9,
      name: 'Health & Beauty',
      type: 'health',
      description: 'Healthcare products and beauty services',
      listings: 145,
      status: 'active',
      views: 8900,
      icon: 'spa',
      color: '#3F51B5',
      featured: false,
      order: 9,
      created_at: '2024-01-04',
      updated_at: '2024-01-07'
    },
    {
      id: 10,
      name: 'Food & Restaurants',
      type: 'food',
      description: 'Restaurants, cafes, and food services',
      listings: 89,
      status: 'pending',
      views: 5600,
      icon: 'restaurant',
      color: '#FF5722',
      featured: false,
      order: 10,
      created_at: '2024-01-04',
      updated_at: '2024-01-06'
    },
    {
      id: 11,
      name: 'Business',
      type: 'business',
      description: 'Business services and opportunities',
      listings: 123,
      status: 'active',
      views: 7800,
      icon: 'business',
      color: '#607D8B',
      featured: false,
      order: 11,
      created_at: '2024-01-05',
      updated_at: '2024-01-05'
    },
    {
      id: 12,
      name: 'Pets & Animals',
      type: 'pets',
      description: 'Pet products and services',
      listings: 45,
      status: 'pending',
      views: 2300,
      icon: 'pets',
      color: '#8BC34A',
      featured: false,
      order: 12,
      created_at: '2024-01-05',
      updated_at: '2024-01-04'
    }
  ];

  const filteredCategories = categories.filter(category => {
    const matchesSearch = category.name.toLowerCase().includes((searchTerm || '').toLowerCase()) ||
      category.description.toLowerCase().includes((searchTerm || '').toLowerCase()) ||
      category.type.toLowerCase().includes((searchTerm || '').toLowerCase());
    const matchesFilter = filterStatus === 'all' || category.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'success';
      case 'pending': return 'warning';
      case 'inactive': return 'error';
      default: return 'default';
    }
  };

  const getCategoryIcon = (iconName) => {
    const iconMap = {
      'home': <Home sx={{ fontSize: 20 }} />,
      'directions_car': <DirectionsCar sx={{ fontSize: 20 }} />,
      'work': <Work sx={{ fontSize: 20 }} />,
      'assignment': <Assignment sx={{ fontSize: 20 }} />,
      'devices': <Devices sx={{ fontSize: 20 }} />,
      'build': <Build sx={{ fontSize: 20 }} />,
      'shopping_bag': <ShoppingBag sx={{ fontSize: 20 }} />,
      'school': <School sx={{ fontSize: 20 }} />,
      'spa': <Spa sx={{ fontSize: 20 }} />,
      'restaurant': <Restaurant sx={{ fontSize: 20 }} />,
      'business': <Business sx={{ fontSize: 20 }} />,
      'pets': <Pets sx={{ fontSize: 20 }} />,
      'trending_up': <TrendingUp sx={{ fontSize: 20 }} />,
      'local_offer': <LocalOffer sx={{ fontSize: 20 }} />,
      'more_horiz': <MoreHoriz sx={{ fontSize: 20 }} />
    };
    return iconMap[iconName] || <Category sx={{ fontSize: 20 }} />;
  };

  const handleItemSelect = (categoryId) => {
    setSelectedItems(prev =>
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const handleBulkAction = (action) => {
    console.log(`Bulk action: ${action} on categories:`, selectedItems);
  };

  const handleEditCategory = (category) => {
    setEditingCategory(category);
    setEditCategoryDialog(true);
  };

  const handleStatusToggle = (categoryId) => {
    console.log(`Toggle status for category: ${categoryId}`);
  };

  const handleFeaturedToggle = (categoryId) => {
    console.log(`Toggle featured for category: ${categoryId}`);
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" fontWeight="bold">
          Categories Management
        </Typography>
        <Button variant="contained" startIcon={<Add />} onClick={() => setAddCategoryDialog(true)}>
          Add New Category
        </Button>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Category sx={{ fontSize: 40, color: '#2196F3', mb: 1 }} />
              <Typography variant="h5" fontWeight="bold">12</Typography>
              <Typography variant="body2" color="text.secondary">Total Categories</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <CheckCircle sx={{ fontSize: 40, color: '#4CAF50', mb: 1 }} />
              <Typography variant="h5" fontWeight="bold">9</Typography>
              <Typography variant="body2" color="text.secondary">Active Categories</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <TrendingUp sx={{ fontSize: 40, color: '#FF9800', mb: 1 }} />
              <Typography variant="h5" fontWeight="bold">1,597</Typography>
              <Typography variant="body2" color="text.secondary">Total Listings</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <LocalOffer sx={{ fontSize: 40, color: '#9C27B0', mb: 1 }} />
              <Typography variant="h5" fontWeight="bold">4</Typography>
              <Typography variant="body2" color="text.secondary">Featured Categories</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Category Overview Cards */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {categories.filter(cat => cat.featured).map((category) => (
          <Grid item xs={12} sm={6} md={3} key={category.id}>
            <Card variant="outlined" sx={{ borderLeft: `4px solid ${category.color}` }}>
              <CardContent sx={{ pb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar sx={{ bgcolor: category.color, mr: 2 }}>
                    {getCategoryIcon(category.icon)}
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="h6" fontWeight="bold">
                      {category.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {category.listings} listings
                    </Typography>
                  </Box>
                  <Badge badgeContent={category.views.toLocaleString()} color="primary">
                    <Visibility sx={{ fontSize: 20 }} />
                  </Badge>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Chip
                    label={category.status}
                    color={getStatusColor(category.status)}
                    size="small"
                  />
                  <Typography variant="caption" color="text.secondary">
                    {category.type}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Filters and Search */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                placeholder="Search categories..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{ startAdornment: <Search sx={{ mr: 1 }} /> }}
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select
                  value={filterStatus}
                  label="Status"
                  onChange={(e) => setFilterStatus(e.target.value)}
                >
                  <MenuItem value="all">All Status</MenuItem>
                  <MenuItem value="active">Active</MenuItem>
                  <MenuItem value="pending">Pending</MenuItem>
                  <MenuItem value="inactive">Inactive</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={5}>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Button variant="outlined" startIcon={<Refresh />} onClick={handleRefresh} disabled={refreshing}>
                  Refresh
                </Button>
                {selectedItems.length > 0 && (
                  <>
                    <Button variant="contained" color="success" onClick={() => handleBulkAction('activate')}>
                      Activate Selected
                    </Button>
                    <Button variant="contained" color="error" onClick={() => handleBulkAction('deactivate')}>
                      Deactivate Selected
                    </Button>
                  </>
                )}
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Categories Table */}
      <Card>
        <CardContent>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell padding="checkbox">
                    <input
                      type="checkbox"
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedItems(filteredCategories.map(category => category.id));
                        } else {
                          setSelectedItems([]);
                        }
                      }}
                    />
                  </TableCell>
                  <TableCell>Category</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Listings</TableCell>
                  <TableCell>Views</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Featured</TableCell>
                  <TableCell>Order</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredCategories.map((category) => (
                  <TableRow key={category.id}>
                    <TableCell padding="checkbox">
                      <input
                        type="checkbox"
                        checked={selectedItems.includes(category.id)}
                        onChange={() => handleItemSelect(category.id)}
                      />
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Avatar sx={{ bgcolor: category.color, mr: 2, width: 32, height: 32 }}>
                          {getCategoryIcon(category.icon)}
                        </Avatar>
                        <Box>
                          <Typography variant="body2" fontWeight="medium">
                            {category.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary" sx={{ maxWidth: 200 }}>
                            {category.description}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ textTransform: 'capitalize' }}>
                        {category.type}
                      </Typography>
                    </TableCell>
                    <TableCell>{category.listings}</TableCell>
                    <TableCell>{category.views.toLocaleString()}</TableCell>
                    <TableCell>
                      <Chip
                        label={category.status}
                        color={getStatusColor(category.status)}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={category.featured}
                            onChange={() => handleFeaturedToggle(category.id)}
                            size="small"
                          />
                        }
                        label=""
                      />
                    </TableCell>
                    <TableCell>{category.order}</TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <IconButton size="small" color="primary">
                          <Visibility />
                        </IconButton>
                        <IconButton size="small" color="success" onClick={() => handleEditCategory(category)}>
                          <Edit />
                        </IconButton>
                        <IconButton size="small" color="error">
                          <Delete />
                        </IconButton>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Add Category Dialog */}
      <Dialog open={addCategoryDialog} onClose={() => setAddCategoryDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Add New Category</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            Configure a new category for the platform. This will allow users to post and browse listings in this category.
          </Typography>
          {/* Add category form fields here */}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAddCategoryDialog(false)}>Cancel</Button>
          <Button variant="contained">Add Category</Button>
        </DialogActions>
      </Dialog>

      {/* Edit Category Dialog */}
      <Dialog open={editCategoryDialog} onClose={() => setEditCategoryDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Edit Category: {editingCategory?.name}</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            Modify category settings and configuration.
          </Typography>
          {/* Edit category form fields here */}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditCategoryDialog(false)}>Cancel</Button>
          <Button variant="contained">Save Changes</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default CategoriesScreen;
