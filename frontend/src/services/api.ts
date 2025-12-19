import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Event-related API calls
export const eventsApi = {
  // Get events with pagination
  getEvents: (page: number = 1, pageSize: number = 10) => 
    api.get(`/events?page=${page}&pageSize=${pageSize}`),
  
  // Get single event
  getEvent: (id: string) => 
    api.get(`/events/${id}`),
  
  // Create event
  createEvent: (data: { name: string; description: string; date: string }) => 
    api.post('/events', data),
  
  // Update event
  updateEvent: (id: string, data: any) => 
    api.patch(`/events/${id}`, data),
  
  // Delete event
  deleteEvent: (id: string) => 
    api.delete(`/events/${id}`),
};