import React, { useState, useEffect } from 'react';
import {
    Container,
    Typography,
    List,
    ListItem,
    ListItemAvatar,
    ListItemText,
    Avatar,
    IconButton,
    Paper,
    Box,
    Button,
    Divider,
    CircularProgress
} from '@mui/material';
import {
    Notifications as NotificationsIcon,
    CheckCircle,
    Delete,
    Message,
    LocalOffer,
    Info
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import apiService from '../services/api';
import { formatDistanceToNow } from '../utils/dateUtils';

const NotificationsPage = () => {
    const navigate = useNavigate();
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchNotifications();
    }, []);

    const fetchNotifications = async () => {
        try {
            const data = await apiService.getNotifications();
            setNotifications(data);
        } catch (error) {
        } finally {
            setLoading(false);
        }
    };

    const handleMarkAllRead = async () => {
        try {
            await apiService.markAllNotificationsAsRead();
            setNotifications(notifications.map(n => ({ ...n, read: true })));
        } catch (error) {
        }
    };

    const handleNotificationClick = async (notification) => {
        if (!notification.read) {
            try {
                await apiService.markNotificationAsRead(notification.id);
                setNotifications(notifications.map(n =>
                    n.id === notification.id ? { ...n, read: true } : n
                ));
            } catch (error) {
            }
        }

        // Navigate based on type
        switch (notification.type) {
            case 'message':
                navigate('/chat');
                break;
            case 'listing_approved':
            case 'listing_rejected':
                navigate(`/listings/${notification.referenceId}`);
                break;
            default:
                // Do nothing or navigate to generic page
                break;
        }
    };

    const getIcon = (type) => {
        switch (type) {
            case 'message':
                return <Message color="primary" />;
            case 'listing_approved':
                return <CheckCircle color="success" />;
            case 'listing_rejected':
                return <Info color="error" />;
            case 'promotion':
                return <LocalOffer color="secondary" />;
            default:
                return <NotificationsIcon color="action" />;
        }
    };

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Container maxWidth="md" sx={{ py: 4 }}>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                <Typography variant="h4" fontWeight="bold">
                    Notifications
                </Typography>
                {notifications.some(n => !n.read) && (
                    <Button onClick={handleMarkAllRead} startIcon={<CheckCircle />}>
                        Mark all as read
                    </Button>
                )}
            </Box>

            <Paper elevation={0} variant="outlined">
                <List>
                    {notifications.length === 0 ? (
                        <Box p={4} textAlign="center">
                            <Typography color="text.secondary">No notifications yet</Typography>
                        </Box>
                    ) : (
                        notifications.map((notification, index) => (
                            <React.Fragment key={notification.id}>
                                {index > 0 && <Divider />}
                                <ListItem
                                    button
                                    onClick={() => handleNotificationClick(notification)}
                                    sx={{
                                        bgcolor: notification.read ? 'transparent' : 'action.hover',
                                        transition: 'background-color 0.3s'
                                    }}
                                >
                                    <ListItemAvatar>
                                        <Avatar sx={{ bgcolor: 'background.paper' }}>
                                            {getIcon(notification.type)}
                                        </Avatar>
                                    </ListItemAvatar>
                                    <ListItemText
                                        primary={
                                            <Typography variant="subtitle1" fontWeight={notification.read ? 'normal' : 'bold'}>
                                                {notification.title}
                                            </Typography>
                                        }
                                        secondary={
                                            <Box>
                                                <Typography variant="body2" color="text.secondary" component="span">
                                                    {notification.message}
                                                </Typography>
                                                <Typography variant="caption" display="block" color="text.disabled" mt={0.5}>
                                                    {formatDistanceToNow(new Date(notification.createdAt), { addSuffix: true })}
                                                </Typography>
                                            </Box>
                                        }
                                    />
                                </ListItem>
                            </React.Fragment>
                        ))
                    )}
                </List>
            </Paper>
        </Container>
    );
};

export default NotificationsPage;
