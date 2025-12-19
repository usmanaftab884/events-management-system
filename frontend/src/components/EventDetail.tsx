import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Paper,
  Typography,
  Button,
  Box,
  CircularProgress,
  Alert,
  Chip,
  Divider,
  IconButton,
  Card,
  CardContent
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import { eventsApi } from '../services/api';

const EventDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [event, setEvent] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      fetchEvent();
    }
  }, [id]);

  const fetchEvent = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await eventsApi.getEvent(id!);
      setEvent(response.data);
    } catch (err) {
      setError('Failed to load event details. The event may not exist.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (event && window.confirm(`Delete "${event.name}" permanently?`)) {
      try {
        await eventsApi.deleteEvent(event.id);
        alert('Event deleted successfully!');
        navigate('/');
      } catch (err) {
        alert('Failed to delete event.');
      }
    }
  };

  const handleEdit = () => {
    if (event) {
      navigate(`/events/${event.id}/edit`);
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="300px">
        <CircularProgress />
        <Typography variant="body1" sx={{ ml: 2 }}>Loading event details...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ m: 2 }}>
        {error}
        <Button sx={{ ml: 2 }} onClick={() => navigate('/')} variant="outlined">
          Back to Events
        </Button>
      </Alert>
    );
  }

  if (!event) {
    return (
      <Alert severity="warning" sx={{ m: 2 }}>
        Event not found.
        <Button sx={{ ml: 2 }} onClick={() => navigate('/')} variant="outlined">
          Back to Events
        </Button>
      </Alert>
    );
  }

  return (
    <Box sx={{ maxWidth: 900, mx: 'auto', p: 3 }}>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate('/')}
        variant="outlined"
        sx={{ mb: 3 }}
      >
        Back to Events
      </Button>

      <Paper elevation={3} sx={{ p: 4 }}>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={3}>
          <Box>
            <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
              {event.name}
            </Typography>
            <Box display="flex" gap={1} flexWrap="wrap">
              <Chip
                label={`ID: ${event.id.substring(0, 8)}...`}
                variant="outlined"
                size="small"
              />
              <Chip
                icon={<CalendarTodayIcon fontSize="small" />}
                label={new Date(event.createdAt).toLocaleDateString()}
                size="small"
                color="info"
                variant="outlined"
              />
            </Box>
          </Box>
          
          <Box>
            <Button
              startIcon={<EditIcon />}
              onClick={handleEdit}
              variant="contained"
              color="primary"
              sx={{ mr: 1 }}
            >
              Edit
            </Button>
            <IconButton
              color="error"
              onClick={handleDelete}
              aria-label="delete"
            >
              <DeleteIcon />
            </IconButton>
          </Box>
        </Box>

        <Divider sx={{ my: 3 }} />

        <Box mb={4}>
          <Typography variant="h6" gutterBottom fontWeight="bold" color="primary">
            Event Description
          </Typography>
          <Card variant="outlined">
            <CardContent>
              <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
                {event.description}
              </Typography>
            </CardContent>
          </Card>
        </Box>

        <Box display="grid" gridTemplateColumns="repeat(auto-fit, minmax(250px, 1fr))" gap={3} mb={4}>
          <Card variant="outlined">
            <CardContent>
              <Box display="flex" alignItems="center" mb={1}>
                <AccessTimeIcon color="primary" sx={{ mr: 1 }} />
                <Typography variant="subtitle1" fontWeight="bold">
                  Event Date & Time
                </Typography>
              </Box>
              <Typography variant="body1">
                {new Date(event.date).toLocaleString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </Typography>
            </CardContent>
          </Card>

          <Card variant="outlined">
            <CardContent>
              <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                Created At
              </Typography>
              <Typography variant="body1">
                {new Date(event.createdAt).toLocaleString()}
              </Typography>
            </CardContent>
          </Card>

          <Card variant="outlined">
            <CardContent>
              <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                Last Updated
              </Typography>
              <Typography variant="body1">
                {new Date(event.updatedAt).toLocaleString()}
              </Typography>
            </CardContent>
          </Card>
        </Box>

        <Box display="flex" justifyContent="flex-end" gap={2} mt={4}>
          <Button
            variant="outlined"
            onClick={() => navigate('/')}
          >
            Back to List
          </Button>
          <Button
            variant="contained"
            color="primary"
            onClick={handleEdit}
            startIcon={<EditIcon />}
          >
            Edit Event
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default EventDetail;