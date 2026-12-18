const SUPABASE_ERROR_MESSAGES = {
  23503: 'The selected committee could not be found.',
  23505: 'A duplicate reference conflict occurred. Please try submitting again.',
  23514: 'One or more fields failed validation. Please review your details and retry.',
  PGRST116: 'The requested record could not be found.',
};

/**
 * Extracts a clean, user-facing error message from Supabase or standard Error instances.
 */
export function normalizeSupabaseError(
  error,
  fallbackMessage = 'An unexpected error occurred while processing your request.',
  overrides = {}
) {
  if (!error) return fallbackMessage;

  const code = error.code ? String(error.code) : '';
  if (code && overrides[code]) {
    return overrides[code];
  }
  if (code && SUPABASE_ERROR_MESSAGES[code]) {
    return SUPABASE_ERROR_MESSAGES[code];
  }

  const message = typeof error.message === 'string' ? error.message : '';
  if (/failed to fetch|networkerror|load failed|fetcherror/i.test(message)) {
    return 'Unable to reach Supabase right now. Please verify your connection and try again.';
  }

  if (message) {
    return message;
  }

  return fallbackMessage;
}
