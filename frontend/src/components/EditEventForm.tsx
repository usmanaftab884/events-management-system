import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  TextField,
  Button,
  Paper,
  Typography,
  Box,
  Alert,
  CircularProgress,
  Breadcrumbs,
  Link
} from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import HomeIcon from '@mui/icons-material/Home';
import EditIcon from '@mui/icons-material/Edit';
import { eventsApi } from '../services/api';

const EditEventForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    date: '',
  });
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (id) {
      fetchEventData();
    }
  }, [id]);

  const fetchEventData = async () => {
    try {
      setFetching(true);
      setError(null);
      const response = await eventsApi.getEvent(id!);
      const event = response.data;
      
      // Format date for datetime-local input
      const date = new Date(event.date);
      const formattedDate = date.toISOString().slice(0, 16);
      
      setFormData({
        name: event.name,
        description: event.description,
        date: formattedDate,
      });
    } catch (err) {
      setError('Failed to load event data. The event may not exist.');
      console.error(err);
    } finally {
      setFetching(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      await eventsApi.updateEvent(id!, formData);
      setSuccess(true);
      setTimeout(() => {
        navigate(`/events/${id}`);
      }, 1500);
    } catch (err) {
      setError('Failed to update event. Please check your connection and try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  if (fetching) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="300px">
        <CircularProgress />
        <Typography variant="body1" sx={{ ml: 2 }}>Loading event data...</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto', p: 3 }}>
      <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 3 }}>
        <Link
          underline="hover"
          color="inherit"
          onClick={() => navigate('/')}
          sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}
        >
          <HomeIcon sx={{ mr: 0.5 }} fontSize="inherit" />
          Events
        </Link>
        <Link
          underline="hover"
          color="inherit"
          onClick={() => navigate(`/events/${id}`)}
          sx={{ cursor: 'pointer' }}
        >
          Event Details
        </Link>
        <Typography color="text.primary" sx={{ display: 'flex', alignItems: 'center' }}>
          <EditIcon sx={{ mr: 0.5 }} fontSize="inherit" />
          Edit
        </Typography>
      </Breadcrumbs>

      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate(`/events/${id}`)}
        variant="outlined"
        sx={{ mb: 3 }}
      >
        Back to Event
      </Button>

      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h5" component="h1" gutterBottom fontWeight="bold">
          Edit Event
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {success && (
          <Alert severity="success" sx={{ mb: 2 }}>
            Event updated successfully! Redirecting back to event details...
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <TextField
            label="Event Name *"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            fullWidth
            variant="outlined"
            disabled={loading}
            inputProps={{ minLength: 3, maxLength: 255 }}
            helperText="Must be between 3-255 characters"
          />

          <TextField
            label="Description *"
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            multiline
            rows={6}
            fullWidth
            variant="outlined"
            disabled={loading}
            inputProps={{ minLength: 10 }}
            helperText="Must be at least 10 characters"
          />

          <TextField
            label="Date & Time *"
            name="date"
            type="datetime-local"
            value={formData.date}
            onChange={handleChange}
            required
            fullWidth
            variant="outlined"
            disabled={loading}
            InputLabelProps={{ shrink: true }}
          />

          <Box display="flex" justifyContent="flex-end" gap={2} mt={4}>
            <Button
              type="button"
              variant="outlined"
              onClick={() => navigate(`/events/${id}`)}
              disabled={loading}
              sx={{ px: 4 }}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              disabled={loading}
              startIcon={<SaveIcon />}
              sx={{ px: 4 }}
            >
              {loading ? 'Saving Changes...' : 'Save Changes'}
            </Button>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default EditEventForm;