import { COMMITTEES, getCommitteeById } from '../data/committees';
import { USE_MOCK_API, apiClient, normalizeApiError } from './api';

/**
 * Fetches all committees from centralized data (mock mode) or backend REST API.
 */
export async function fetchCommittees() {
  if (USE_MOCK_API) {
    return [...COMMITTEES];
  }

  try {
    const response = await apiClient.get('/committees');
    return response.data?.committees || response.data;
  } catch (error) {
    throw new Error(normalizeApiError(error));
  }
}

/**
 * Fetches a single committee record by URL slug ID.
 */
export async function fetchCommitteeById(committeeId) {
  if (USE_MOCK_API) {
    const committee = getCommitteeById(committeeId);
    if (!committee) {
      throw new Error('Committee not found.');
    }
    return committee;
  }

  try {
    const response = await apiClient.get(`/committees/${committeeId}`);
    return response.data?.committee || response.data;
  } catch (error) {
    throw new Error(normalizeApiError(error));
  }
}
