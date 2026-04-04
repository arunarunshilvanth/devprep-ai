import axios from 'axios';

const api = axios.create({
  // WHY: use environment variable so it works both locally and in production
  baseURL: `${import.meta.env.VITE_API_URL}/api`,
});

export default api;