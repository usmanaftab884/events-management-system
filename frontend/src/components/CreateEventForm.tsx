import React, { useState } from 'react';
import {
  TextField,
  Button,
  Paper,
  Typography,
  Box,
  Alert
} from '@mui/material';
import { eventsApi } from '../services/api';
import SendIcon from '@mui/icons-material/Send';

const CreateEventForm: React.FC<{ onSuccess?: () => void }> = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    date: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      await eventsApi.createEvent(formData);
      setSuccess(true);
      // Reset form
      setFormData({ name: '', description: '', date: '' });
      if (onSuccess) onSuccess();
    } catch (err) {
      setError('Failed to create event. Please check your connection and try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <Paper elevation={3} sx={{ p: 4, maxWidth: 800, mx: 'auto', my: 4 }}>
      <Typography variant="h5" component="h2" gutterBottom fontWeight="bold">
        Create New Event
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>Event created successfully!</Alert>}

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
          rows={4}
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

        <Button
          type="submit"
          variant="contained"
          size="large"
          disabled={loading}
          endIcon={<SendIcon />}
          sx={{ mt: 2, py: 1.5 }}
        >
          {loading ? 'Creating Event...' : 'Create Event'}
        </Button>
      </Box>
    </Paper>
  );
};

export default CreateEventForm;