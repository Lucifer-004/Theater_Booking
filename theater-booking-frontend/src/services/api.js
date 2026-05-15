import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:8085/api'
});

export const getMovies = () => API.get('/movies');
export const getMovieById = (id) => API.get(`/movies/${id}`);
export const bookTicket = (bookingData) => API.post('/bookings', bookingData);
export const getBookings = () => API.get('/bookings');
export const cancelBooking = (id) => API.delete(`/bookings/${id}`);

export default API;
