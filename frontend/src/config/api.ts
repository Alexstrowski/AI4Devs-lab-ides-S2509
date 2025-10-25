import axios from 'axios';

export const API_BASE_URL = 'http://localhost:3010';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for logging (development)
apiClient.interceptors.request.use(
  (config) => {
    console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('🚨 Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => {
    console.log(`✅ API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('🚨 Response Error:', error.response?.data || error.message);
    
    // Handle network errors
    if (!error.response) {
      return Promise.reject({
        message: 'Error de conexión con el servidor. Verifique su conexión a internet.',
      });
    }

    // Handle server errors
    const { status, data } = error.response;
    
    if (status >= 500) {
      return Promise.reject({
        message: 'Error interno del servidor. Por favor, inténtelo de nuevo.',
      });
    }

    // Pass through client errors (400-499) as they contain validation info
    return Promise.reject(data);
  }
);