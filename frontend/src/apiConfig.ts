// API base URL - change for production
// In development: use localhost
// In production: use Azure App Service URL

const isDevelopment = import.meta.env.DEV;

// Azure backend URL
const PRODUCTION_API_URL = 'https://hilton-books-api-andrew.azurewebsites.net';

export const API_BASE_URL = isDevelopment 
  ? 'http://localhost:5164'
  : (import.meta.env.VITE_API_URL || PRODUCTION_API_URL);

export default API_BASE_URL;