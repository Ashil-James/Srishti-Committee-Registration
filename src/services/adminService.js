import { getSupabaseClient } from '../lib/supabase';
import { normalizeSupabaseError } from './api';
import { mapCommitteeRow } from './committeeService';

export const DEFAULT_ADMIN_USERNAME = 'Admin_Srishti_Committee';
const DEFAULT_ADMIN_EMAIL = 'admin_srishti_committee@srishti2026.org';
const VALID_COMMITTEE_STATUSES = new Set(['open', 'closed']);
const VALID_REVIEW_STATUSES = new Set(['pending', 'shortlisted', 'rejected']);

function decodeJwtClaims(token) {
  if (typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;

  try {
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');
    const json = atob(padded);
    return JSON.parse(json);
  } catch {
    return null;
  }
}

function mapApplicationRow(row) {
  return {
    id: row.id,
    referenceId: row.reference_id,
    committeeId: row.committee_id,
    fullName: row.full_name,
    department: row.department,
    semester: Number(row.semester),
    phoneNumber: row.phone_number,
    email: row.email,
    previousExperience: Boolean(row.previous_experience),
    experienceDescription: row.experience_description || '',
    reviewStatus: row.review_status || 'pending',
    submittedAt: row.submitted_at || row.created_at,
    createdAt: row.created_at || row.submitted_at,
  };
}

function mapAdminProfile(row, user) {
  const metadataUsername =
    typeof user?.user_metadata?.username === 'string'
      ? user.user_metadata.username
      : '';
  return {
    userId: row.user_id,
    username: row.username || metadataUsername || DEFAULT_ADMIN_USERNAME,
    email: row.email || user?.email || '',
    createdAt: row.created_at || null,
  };
}

function isMissingRpcError(error) {
  const code = error?.code ? String(error.code) : '';
  const message = typeof error?.message === 'string' ? error.message : '';
  return (
    code === 'PGRST202' ||
    code === '42883' ||
    /resolve_admin_login_email|could not find the function/i.test(message)
  );
}

function isMissingColumnError(error, columnName) {
  const code = error?.code ? String(error.code) : '';
  const message = typeof error?.message === 'string' ? error.message : '';
  return (
    (code === '42703' || code === 'PGRST204') &&
    message.toLowerCase().includes(columnName.toLowerCase())
  );
}

async function fetchAdminAllowlistRow(supabase, userId) {
  const primary = await supabase
    .from('admins')
    .select('user_id, username, email, created_at')
    .eq('user_id', userId)
    .maybeSingle();

  if (!primary.error) {
    return primary.data;
  }

  if (isMissingColumnError(primary.error, 'username')) {
    const fallback = await supabase
      .from('admins')
      .select('user_id, email, created_at')
      .eq('user_id', userId)
      .maybeSingle();

    if (fallback.error) throw fallback.error;
    return fallback.data;
  }

  throw primary.error;
}

async function resolveAdminLoginEmail(supabase, identifier) {
  const trimmed = String(identifier || '').trim();
  if (!trimmed) return null;

  const { data, error } = await supabase.rpc('resolve_admin_login_email', {
    p_identifier: trimmed,
  });

  if (!error) {
    if (typeof data === 'string' && data.trim()) {
      return data.trim();
    }
    return trimmed.includes('@') ? trimmed : null;
  }

  if (isMissingRpcError(error)) {
    if (trimmed.toLowerCase() === DEFAULT_ADMIN_USERNAME.toLowerCase()) {
      return DEFAULT_ADMIN_EMAIL;
    }
    if (trimmed.includes('@')) {
      return trimmed;
    }
    throw new Error(
      'Admin login lookup is not initialized in Supabase yet. Run the latest supabase/setup.sql in your Supabase SQL Editor.'
    );
  }

  throw error;
}

/**
 * Verifies the active Supabase JWT session with Auth server and checks public.admins membership.
 */
export async function getVerifiedAdminSession() {
  try {
    const supabase = getSupabaseClient();
    const {
      data: { session },
      error: sessionError,
    } = await supabase.auth.getSession();

    if (sessionError) {
      throw sessionError;
    }

    if (!session?.access_token) {
      return { authenticated: false, admin: null, accessToken: null, jwtClaims: null };
    }

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser(session.access_token);

    if (userError || !user) {
      await supabase.auth.signOut({ scope: 'local' });
      return { authenticated: false, admin: null, accessToken: null, jwtClaims: null };
    }

    const adminRow = await fetchAdminAllowlistRow(supabase, user.id);
    if (!adminRow) {
      await supabase.auth.signOut({ scope: 'local' });
      return {
        authenticated: false,
        unauthorized: true,
        admin: null,
        accessToken: null,
        jwtClaims: null,
      };
    }

    return {
      authenticated: true,
      admin: mapAdminProfile(adminRow, user),
      accessToken: session.access_token,
      jwtClaims: decodeJwtClaims(session.access_token),
    };
  } catch (error) {
    throw new Error(
      normalizeSupabaseError(error, 'Unable to verify admin authentication session.')
    );
  }
}

async function requireAdminSession() {
  const sessionState = await getVerifiedAdminSession();
  if (!sessionState.authenticated) {
    throw new Error(
      'Your admin JWT session is missing or expired. Please sign in again.'
    );
  }
  return sessionState;
}

/**
 * Authenticates an admin using username or email + password via Supabase Auth JWT.
 */
export async function loginAdmin({ username, password }) {
  try {
    const supabase = getSupabaseClient();
    const resolvedEmail = await resolveAdminLoginEmail(supabase, username);

    if (!resolvedEmail) {
      throw new Error('Invalid username or password.');
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email: resolvedEmail,
      password,
    });

    if (error) {
      if (/invalid login credentials/i.test(error.message || '')) {
        throw new Error('Invalid username or password.');
      }
      throw error;
    }

    const accessToken = data?.session?.access_token;
    const user = data?.user;

    if (!accessToken || !user) {
      throw new Error('Authentication did not return a valid JWT session.');
    }

    const adminRow = await fetchAdminAllowlistRow(supabase, user.id);
    if (!adminRow) {
      await supabase.auth.signOut({ scope: 'local' });
      throw new Error('This account is not authorized for admin access.');
    }

    return {
      authenticated: true,
      admin: mapAdminProfile(adminRow, user),
      accessToken,
      jwtClaims: decodeJwtClaims(accessToken),
    };
  } catch (error) {
    throw new Error(
      normalizeSupabaseError(error, 'Unable to sign in to the admin portal.')
    );
  }
}

/**
 * Signs out the current admin and clears the Supabase JWT session.
 */
export async function logoutAdmin() {
  try {
    const supabase = getSupabaseClient();
    const { error } = await supabase.auth.signOut();
    if (error) {
      throw error;
    }
  } catch (error) {
    throw new Error(
      normalizeSupabaseError(error, 'Unable to sign out right now.')
    );
  }
}

/**
 * Fetches all student registrations ordered newest-first using the verified admin JWT.
 */
export async function fetchAdminApplications() {
  try {
    await requireAdminSession();
    const supabase = getSupabaseClient();
    const { data, error } = await supabase
      .from('applications')
      .select('*')
      .order('submitted_at', { ascending: false })
      .order('created_at', { ascending: false });

    if (error) {
      throw error;
    }

    return (data || []).map(mapApplicationRow);
  } catch (error) {
    throw new Error(
      normalizeSupabaseError(error, 'Unable to load committee registrations.')
    );
  }
}

/**
 * Opens or closes recruitment for a committee using the verified admin JWT.
 */
export async function updateCommitteeStatus({ committeeId, status }) {
  if (!VALID_COMMITTEE_STATUSES.has(status)) {
    throw new Error('Committee status must be either open or closed.');
  }

  try {
    await requireAdminSession();
    const supabase = getSupabaseClient();
    const { data, error } = await supabase
      .from('committees')
      .update({ status })
      .eq('id', committeeId)
      .select('*')
      .single();

    if (error) {
      throw error;
    }

    return mapCommitteeRow(data);
  } catch (error) {
    throw new Error(
      normalizeSupabaseError(
        error,
        'Unable to update committee recruitment status.',
        {
          42501: 'Only authenticated admins can open or close committees.',
        }
      )
    );
  }
}

/**
 * Updates the review status of a student registration using the verified admin JWT.
 */
export async function updateApplicationReviewStatus({ applicationId, reviewStatus }) {
  if (!VALID_REVIEW_STATUSES.has(reviewStatus)) {
    throw new Error('Review status must be pending, shortlisted, or rejected.');
  }

  try {
    await requireAdminSession();
    const supabase = getSupabaseClient();
    const { data, error } = await supabase
      .from('applications')
      .update({ review_status: reviewStatus })
      .eq('id', applicationId)
      .select('*')
      .single();

    if (error) {
      throw error;
    }

    return mapApplicationRow(data);
  } catch (error) {
    throw new Error(
      normalizeSupabaseError(
        error,
        'Unable to update application review status.',
        {
          42501: 'Only authenticated admins can review applications.',
        }
      )
    );
  }
}
