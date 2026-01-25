// Fetch API URL from server config endpoint
let apiUrl = 'http://localhost:3000';

export const fetchConfig = async () => {
  try {
    const response = await fetch('/api/config');
    const config = await response.json();
    apiUrl = config.apiUrl;
  } catch (error) {
    console.warn('Failed to fetch config, using default API URL');
  }
};

export const getApiUrl = () => apiUrl;
