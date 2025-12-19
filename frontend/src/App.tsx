import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Container, CssBaseline, AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import EventList from './components/EventList';
import CreateEventForm from './components/CreateEventForm';
import EventDetail from './components/EventDetail';
import EditEventForm from './components/EditEventForm';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';

function App() {
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <Router>
      <CssBaseline />
      
      <AppBar position="static">
        <Toolbar>
          <CalendarTodayIcon sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Events Management System
          </Typography>
          <Button color="inherit" onClick={() => window.location.href = '/'}>
            Home
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Routes>
          {/* Home page with create form and event list */}
          <Route path="/" element={
            <>
              <CreateEventForm onSuccess={() => setRefreshKey(k => k + 1)} />
              <Box mt={4}>
                <div key={refreshKey}>
                  <EventList />
                </div>
              </Box>
            </>
          } />
          
          {/* Single event detail page */}
          <Route path="/events/:id" element={<EventDetail />} />
          
          {/* Edit event page */}
          <Route path="/events/:id/edit" element={<EditEventForm />} />
          
          {/* Fallback for unknown routes */}
          <Route path="*" element={
            <Box textAlign="center" py={10}>
              <Typography variant="h5" gutterBottom>
                404 - Page Not Found
              </Typography>
              <Button variant="contained" onClick={() => window.location.href = '/'}>
                Go to Home
              </Button>
            </Box>
          } />
        </Routes>
        
        <Box mt={8} pt={3} borderTop={1} borderColor="divider" textAlign="center">
          <Typography variant="body2" color="text.secondary">
            Events Management System - Assignment Submission
          </Typography>
          <Typography variant="caption" color="text.secondary" display="block">
            Backend: NestJS + Prisma + PostgreSQL | Frontend: React + Material UI
          </Typography>
        </Box>
      </Container>
    </Router>
  );
}

export default App;