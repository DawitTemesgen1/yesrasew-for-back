import React, { useState } from 'react';
import {
    Container, Typography, Box, Paper, List, ListItem, ListItemIcon, ListItemText,
    ListItemSecondaryAction, Switch, Divider, Button, Dialog, DialogTitle,
    DialogContent, DialogActions, TextField, useTheme, useMediaQuery, IconButton
} from '@mui/material';
import {
    Notifications, Lock, Language, DarkMode, Delete, Help, Info,
    ChevronRight, Security, Email, Phone
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const SettingsPage = () => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const navigate = useNavigate();

    const [notifications, setNotifications] = useState({
        email: true,
        push: true,
        marketing: false
    });

    const [darkMode, setDarkMode] = useState(false);
    const [language, setLanguage] = useState('English');
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

    const handleToggle = (key) => {
        setNotifications({ ...notifications, [key]: !notifications[key] });
    };

    const SettingSection = ({ title, children }) => (
        <Box sx={{ mb: 4 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom color="primary" sx={{ mb: 2 }}>
                {title}
            </Typography>
            <Paper variant="outlined" sx={{ borderRadius: 3, overflow: 'hidden' }}>
                <List disablePadding>
                    {children}
                </List>
            </Paper>
        </Box>
    );

    return (
        <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', pb: 8 }}>
            <Box sx={{ bgcolor: 'primary.main', color: 'white', py: 6 }}>
                <Container maxWidth="lg">
                    <Typography variant={isMobile ? "h4" : "h3"} fontWeight="bold" gutterBottom>
                        Settings
                    </Typography>
                    <Typography variant="body1" sx={{ opacity: 0.9 }}>
                        Manage your app preferences and account security
                    </Typography>
                </Container>
            </Box>

            <Container maxWidth="md" sx={{ mt: -4 }}>
                <Paper sx={{ p: { xs: 2, md: 4 }, borderRadius: 4 }}>

                    <SettingSection title="Account Security">
                        <ListItem button onClick={() => navigate('/change-password')}>
                            <ListItemIcon><Lock color="primary" /></ListItemIcon>
                            <ListItemText
                                primary="Change Password"
                                secondary="Update your password securely"
                            />
                            <ChevronRight color="action" />
                        </ListItem>
                        <Divider />
                        <ListItem button>
                            <ListItemIcon><Security color="primary" /></ListItemIcon>
                            <ListItemText
                                primary="Two-Factor Authentication"
                                secondary="Add an extra layer of security"
                            />
                            <Switch edge="end" />
                        </ListItem>
                    </SettingSection>

                    <SettingSection title="Notifications">
                        <ListItem>
                            <ListItemIcon><Email color="primary" /></ListItemIcon>
                            <ListItemText
                                primary="Email Notifications"
                                secondary="Receive updates via email"
                            />
                            <Switch
                                edge="end"
                                checked={notifications.email}
                                onChange={() => handleToggle('email')}
                            />
                        </ListItem>
                        <Divider />
                        <ListItem>
                            <ListItemIcon><Notifications color="primary" /></ListItemIcon>
                            <ListItemText
                                primary="Push Notifications"
                                secondary="Receive updates on your device"
                            />
                            <Switch
                                edge="end"
                                checked={notifications.push}
                                onChange={() => handleToggle('push')}
                            />
                        </ListItem>
                        <Divider />
                        <ListItem>
                            <ListItemIcon><Info color="primary" /></ListItemIcon>
                            <ListItemText
                                primary="Marketing Emails"
                                secondary="Receive offers and promotions"
                            />
                            <Switch
                                edge="end"
                                checked={notifications.marketing}
                                onChange={() => handleToggle('marketing')}
                            />
                        </ListItem>
                    </SettingSection>

                    <SettingSection title="Preferences">
                        <ListItem button>
                            <ListItemIcon><Language color="primary" /></ListItemIcon>
                            <ListItemText
                                primary="Language"
                                secondary={language}
                            />
                            <ChevronRight color="action" />
                        </ListItem>
                        <Divider />
                        <ListItem>
                            <ListItemIcon><DarkMode color="primary" /></ListItemIcon>
                            <ListItemText
                                primary="Dark Mode"
                                secondary="Toggle dark theme"
                            />
                            <Switch
                                edge="end"
                                checked={darkMode}
                                onChange={() => setDarkMode(!darkMode)}
                            />
                        </ListItem>
                    </SettingSection>

                    <SettingSection title="Support & About">
                        <ListItem button>
                            <ListItemIcon><Help color="primary" /></ListItemIcon>
                            <ListItemText
                                primary="Help Center"
                                secondary="FAQs and support"
                            />
                            <ChevronRight color="action" />
                        </ListItem>
                        <Divider />
                        <ListItem button>
                            <ListItemIcon><Info color="primary" /></ListItemIcon>
                            <ListItemText
                                primary="About Yesira Sew"
                                secondary="Version 1.0.0"
                            />
                            <ChevronRight color="action" />
                        </ListItem>
                    </SettingSection>

                    <Box sx={{ mt: 4, pt: 4, borderTop: `1px solid ${theme.palette.divider}` }}>
                        <Button
                            variant="outlined"
                            color="error"
                            startIcon={<Delete />}
                            onClick={() => setDeleteDialogOpen(true)}
                            fullWidth
                        >
                            Delete Account
                        </Button>
                    </Box>

                </Paper>
            </Container>

            {/* Delete Account Dialog */}
            <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
                <DialogTitle sx={{ color: 'error.main' }}>Delete Account?</DialogTitle>
                <DialogContent>
                    <Typography>
                        Are you sure you want to delete your account? This action cannot be undone and all your data will be permanently lost.
                    </Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
                    <Button color="error" variant="contained" onClick={() => setDeleteDialogOpen(false)}>
                        Delete Permanently
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default SettingsPage;
