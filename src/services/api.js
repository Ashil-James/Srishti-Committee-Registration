import axios from 'axios';

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const USE_MOCK_API = import.meta.env.VITE_USE_MOCK_API !== 'false';

/**
 * Shared Axios client configured for future Node/Express/PostgreSQL backend integration.
 */
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Extracts a clean, user-facing error message from Axios or standard Error instances.
 */
export function normalizeApiError(error) {
  if (axios.isAxiosError(error)) {
    if (error.response?.data?.message) {
      return error.response.data.message;
    }
    if (error.code === 'ECONNABORTED') {
      return 'The request timed out while connecting to the recruitment server. Please try again.';
    }
    if (!error.response) {
      return 'Unable to reach the recruitment server right now. Please verify your connection or try again later.';
    }
    return `Server returned an unexpected response (${error.response.status}). Please try again.`;
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return 'An unexpected error occurred while processing your request.';
}
