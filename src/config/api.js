// API Configuration
const API_BASE_URL = 'http://localhost/hotel-backend/api';

export const API_ENDPOINTS = {
  // Authentication
  AUTH: {
    LOGIN: `${API_BASE_URL}/auth.php?action=login`,
    REGISTER: `${API_BASE_URL}/auth.php?action=register`,
    LOGOUT: `${API_BASE_URL}/auth.php?action=logout`,
  },
  // Rooms
  ROOMS: {
    LIST: `${API_BASE_URL}/rooms.php?action=list`,
    GET: (id) => `${API_BASE_URL}/rooms.php?action=get&id=${id}`,
  },
  // Reservations
  RESERVATIONS: {
    CREATE: `${API_BASE_URL}/reservations.php?action=create`,
    LIST: `${API_BASE_URL}/reservations.php?action=list`,
    GET: (id) => `${API_BASE_URL}/reservations.php?action=get&id=${id}`,
    CONFIRM: `${API_BASE_URL}/reservations.php?action=confirm`,
    CANCEL: `${API_BASE_URL}/reservations.php?action=cancel`,
  },
  // Housekeeping
  HOUSEKEEPING: {
    CREATE: `${API_BASE_URL}/housekeeping.php?action=create`,
    LIST: `${API_BASE_URL}/housekeeping.php?action=list`,
    GET: (id) => `${API_BASE_URL}/housekeeping.php?action=get&id=${id}`,
  },
  // Room Service
  ROOM_SERVICE: {
    CREATE: `${API_BASE_URL}/roomservice.php?action=create`,
    LIST: `${API_BASE_URL}/roomservice.php?action=list`,
    GET: (id) => `${API_BASE_URL}/roomservice.php?action=get&id=${id}`,
  },
  // Spa
  SPA: {
    CREATE: `${API_BASE_URL}/spa.php?action=create`,
    LIST: `${API_BASE_URL}/spa.php?action=list`,
    GET: (id) => `${API_BASE_URL}/spa.php?action=get&id=${id}`,
    CANCEL: `${API_BASE_URL}/spa.php?action=cancel`,
  },
};

// Helper function for API calls
export const apiCall = async (url, options = {}) => {
  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include', // Important for session cookies
  };

  // Add user_id to request body if user is logged in
  if (options.body && typeof options.body === 'string') {
    try {
      const bodyData = JSON.parse(options.body);
      const userData = localStorage.getItem('user');
      if (userData && bodyData.action) {
        const user = JSON.parse(userData);
        bodyData.user_id = user.user_id;
        options.body = JSON.stringify(bodyData);
      }
    } catch (e) {
      // If body is not JSON, skip
    }
  } else if (options.body && typeof options.body === 'object') {
    const userData = localStorage.getItem('user');
    if (userData && options.body.action) {
      const user = JSON.parse(userData);
      options.body.user_id = user.user_id;
    }
  }

  const config = {
    ...defaultOptions,
    ...options,
    headers: {
      ...defaultOptions.headers,
      ...options.headers,
    },
  };

  // Convert body object to JSON string if needed
  if (config.body && typeof config.body === 'object') {
    config.body = JSON.stringify(config.body);
  }

  try {
    const response = await fetch(url, config);
    const contentType = response.headers.get('content-type');
    
    const text = await response.text();
    
    if (!contentType || !contentType.includes('application/json')) {
      return {
        success: false,
        message: 'Server returned non-JSON response. Please check the API endpoint.'
      };
    }
    
    try {
      const data = JSON.parse(text);
      return data;
    } catch (parseError) {
      return {
        success: false,
        message: 'Invalid JSON response from server. Please check the API endpoint.'
      };
    }
  } catch (error) {
    return {
      success: false,
      message: 'Network error: ' + error.message,
    };
  }
};

