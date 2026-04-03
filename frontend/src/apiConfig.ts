// API base URL - change for production
const isDevelopment = import.meta.env.DEV;

export const API_BASE_URL = isDevelopment 
  ? 'http://localhost:5164' 
  : ''; // Will be set to your Azure API URL after deployment

export default API_BASE_URL;