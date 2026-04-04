// WHY: axios instance with base URL set once
// every API call in the app uses this — no need to repeat the URL
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});

export default api;