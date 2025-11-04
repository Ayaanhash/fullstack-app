// API Base Configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Helper function to handle API responses
const handleResponse = async (response) => {
  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.message || 'API request failed');
  }
  
  return data;
};

// Helper function to get auth headers
const getAuthHeaders = () => {
  const token = localStorage.getItem('gymverse_token');
  return {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` })
  };
};

// ========================================
// AUTH API
// ========================================
export const authAPI = {
  // Register new user
  register: async (userData) => {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    return handleResponse(response);
  },

  // Login user
  login: async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });
    const data = await handleResponse(response);
    
    // Store token in localStorage
    if (data.token) {
      localStorage.setItem('gymverse_token', data.token);
      localStorage.setItem('gymverse_user', JSON.stringify(data.user));
    }
    
    return data;
  },

  // Logout user
  logout: () => {
    localStorage.removeItem('gymverse_token');
    localStorage.removeItem('gymverse_user');
  },

  // Get current user
  getCurrentUser: () => {
    const userStr = localStorage.getItem('gymverse_user');
    return userStr ? JSON.parse(userStr) : null;
  }
};

// ========================================
// USERS API
// ========================================
export const usersAPI = {
  // Get user profile
  getProfile: async (userId) => {
    const response = await fetch(`${API_BASE_URL}/users/${userId}`, {
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  },

  // Update user profile
  updateProfile: async (userId, updates) => {
    const response = await fetch(`${API_BASE_URL}/users/${userId}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(updates)
    });
    return handleResponse(response);
  },

  // Get user stats
  getStats: async (userId) => {
    const response = await fetch(`${API_BASE_URL}/users/${userId}/stats`, {
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  },

  // Update user stats (workouts, calories, etc.)
  updateStats: async (userId, stats) => {
    const response = await fetch(`${API_BASE_URL}/users/${userId}/stats`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(stats)
    });
    return handleResponse(response);
  }
};

// ========================================
// CLASSES API
// ========================================
export const classesAPI = {
  // Get all classes
  getAll: async (filters = {}) => {
    const queryString = new URLSearchParams(filters).toString();
    const response = await fetch(`${API_BASE_URL}/classes?${queryString}`, {
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  },

  // Get class by ID
  getById: async (classId) => {
    const response = await fetch(`${API_BASE_URL}/classes/${classId}`, {
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  },

  // Get upcoming classes
  getUpcoming: async () => {
    const response = await fetch(`${API_BASE_URL}/classes/upcoming`, {
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  }
};

// ========================================
// BOOKINGS API
// ========================================
export const bookingsAPI = {
  // Create new booking
  create: async (bookingData) => {
    const response = await fetch(`${API_BASE_URL}/bookings`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(bookingData)
    });
    return handleResponse(response);
  },

  // Get user bookings
  getUserBookings: async (userId) => {
    const response = await fetch(`${API_BASE_URL}/bookings/user/${userId}`, {
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  },

  // Cancel booking
  cancel: async (bookingId) => {
    const response = await fetch(`${API_BASE_URL}/bookings/${bookingId}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  }
};

// ========================================
// WORKOUTS API
// ========================================
export const workoutsAPI = {
  // Get all workouts
  getAll: async (filters = {}) => {
    const queryString = new URLSearchParams(filters).toString();
    const response = await fetch(`${API_BASE_URL}/workouts?${queryString}`, {
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  },

  // Log workout
  logWorkout: async (workoutData) => {
    const response = await fetch(`${API_BASE_URL}/workouts/log`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(workoutData)
    });
    return handleResponse(response);
  },

  // Get user workout history
  getHistory: async (userId) => {
    const response = await fetch(`${API_BASE_URL}/workouts/history/${userId}`, {
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  }
};

// ========================================
// TRAINERS API
// ========================================
export const trainersAPI = {
  // Get all trainers
  getAll: async () => {
    const response = await fetch(`${API_BASE_URL}/trainers`, {
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  },

  // Get trainer by ID
  getById: async (trainerId) => {
    const response = await fetch(`${API_BASE_URL}/trainers/${trainerId}`, {
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  }
};

// ========================================
// MEMBERSHIPS API
// ========================================
export const membershipsAPI = {
  // Get all membership plans
  getPlans: async () => {
    const response = await fetch(`${API_BASE_URL}/memberships/plans`, {
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  },

  // Subscribe to membership
  subscribe: async (subscriptionData) => {
    const response = await fetch(`${API_BASE_URL}/memberships/subscribe`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(subscriptionData)
    });
    return handleResponse(response);
  },

  // Get user membership
  getUserMembership: async (userId) => {
    const response = await fetch(`${API_BASE_URL}/memberships/user/${userId}`, {
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  }
};

// ========================================
// LEADERBOARD API
// ========================================
export const leaderboardAPI = {
  // Get leaderboard
  get: async (period = 'month') => {
    const response = await fetch(`${API_BASE_URL}/leaderboard?period=${period}`, {
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  },

  // Get user rank
  getUserRank: async (userId) => {
    const response = await fetch(`${API_BASE_URL}/leaderboard/user/${userId}`, {
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  }
};

// ========================================
// REVIEWS API
// ========================================
export const reviewsAPI = {
  // Create review
  create: async (reviewData) => {
    const response = await fetch(`${API_BASE_URL}/reviews`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(reviewData)
    });
    return handleResponse(response);
  },

  // Get reviews for trainer/class
  getByTarget: async (targetType, targetId) => {
    const response = await fetch(`${API_BASE_URL}/reviews/${targetType}/${targetId}`, {
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  }
};

// ========================================
// HEALTH CHECK
// ========================================
export const healthAPI = {
  check: async () => {
    const response = await fetch(`${API_BASE_URL}/health`);
    return handleResponse(response);
  }
};

export default {
  auth: authAPI,
  users: usersAPI,
  classes: classesAPI,
  bookings: bookingsAPI,
  workouts: workoutsAPI,
  trainers: trainersAPI,
  memberships: membershipsAPI,
  leaderboard: leaderboardAPI,
  reviews: reviewsAPI,
  health: healthAPI
};
