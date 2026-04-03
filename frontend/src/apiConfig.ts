// API base URL - change for production
// In development: use localhost
// In production: use Azure App Service URL (set VITE_API_URL env var, or update below)

const isDevelopment = import.meta.env.DEV;

export const API_BASE_URL = isDevelopment 
  ? 'http://localhost:5164'
  : (import.meta.env.VITE_API_URL || 'https://YOUR-BACKEND-URL-HERE.azurewebsites.net');

export default API_BASE_URL;