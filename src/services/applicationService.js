import { getCommitteeById } from '../data/committees';
import { USE_MOCK_API, apiClient, normalizeApiError } from './api';

function buildMockReferenceId(committeeId) {
  const prefix = committeeId.slice(0, 3).toUpperCase();
  const suffix = Math.random().toString(36).substring(2, 7).toUpperCase();
  return `SR26-${prefix}-${suffix}`;
}

/**
 * Real HTTP submission handler for future Node.js / Express / PostgreSQL backend.
 * Endpoint contract: POST /applications
 */
export async function submitApplicationToApi(payload) {
  try {
    const response = await apiClient.post('/applications', payload);
    const data = response.data || {};
    return {
      success: true,
      mode: 'api',
      referenceId: data.referenceId || data.id || null,
      submittedAt: data.submittedAt || payload.submittedAt,
      committeeId: payload.committeeId,
      committeeName: data.committeeName || getCommitteeById(payload.committeeId)?.name || payload.committeeId,
      applicantName: payload.fullName,
      message: data.message || 'Your application has been submitted successfully.',
    };
  } catch (error) {
    throw new Error(normalizeApiError(error));
  }
}

/**
 * Clearly separated mock submission handler used when no backend is connected.
 * Does NOT persist data to localStorage or claim permanent storage.
 */
export async function submitApplicationMock(payload, options = {}) {
  await new Promise((resolve) => setTimeout(resolve, 800));

  const committee = getCommitteeById(payload.committeeId);
  if (!committee) {
    throw new Error('The selected committee could not be found.');
  }

  if (committee.status !== 'open') {
    throw new Error(
      `Recruitment for ${committee.name} is currently closed and cannot accept applications.`
    );
  }

  const shouldSimulateFailure =
    options.simulateFailure ||
    (typeof window !== 'undefined' &&
      new URLSearchParams(window.location.search).get('simulateError') === 'true');

  if (shouldSimulateFailure) {
    throw new Error(
      'Simulated submission failure: unable to confirm application delivery. Please retry.'
    );
  }

  return {
    success: true,
    mode: 'mock',
    referenceId: buildMockReferenceId(committee.id),
    submittedAt: payload.submittedAt,
    committeeId: committee.id,
    committeeName: committee.name,
    applicantName: payload.fullName,
    message:
      'Demo mode: This application submission was simulated on the frontend and was not permanently stored in a database.',
  };
}

/**
 * Unified application submission entry point consumed by applicationSlice.
 */
export async function submitCommitteeApplication(payload, options = {}) {
  if (USE_MOCK_API) {
    return submitApplicationMock(payload, options);
  }
  return submitApplicationToApi(payload);
}
