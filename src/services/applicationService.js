import { getSupabaseClient } from '../lib/supabase';
import { normalizeSupabaseError } from './api';

function buildReferenceId(committeeId) {
  const prefix = committeeId.slice(0, 3).toUpperCase();
  const randomSource =
    typeof globalThis.crypto?.randomUUID === 'function'
      ? globalThis.crypto.randomUUID().replace(/-/g, '').slice(0, 6)
      : Math.random().toString(36).substring(2, 8);
  return `SR27-${prefix}-${randomSource.toUpperCase()}`;
}

/**
 * Fetches active departments and semesters for the application form from Supabase.
 */
export async function fetchApplicationFormOptions() {
  try {
    const supabase = getSupabaseClient();
    const [departmentsRes, semestersRes] = await Promise.all([
      supabase
        .from('departments')
        .select('id, name, sort_order')
        .eq('active', true)
        .order('sort_order', { ascending: true }),
      supabase
        .from('semesters')
        .select('value, label, sort_order')
        .eq('active', true)
        .order('sort_order', { ascending: true }),
    ]);

    if (departmentsRes.error) {
      throw departmentsRes.error;
    }
    if (semestersRes.error) {
      throw semestersRes.error;
    }

    return {
      departments: (departmentsRes.data || []).map((row) => row.name),
      semesters: (semestersRes.data || []).map((row) => ({
        value: Number(row.value),
        label: row.label,
      })),
    };
  } catch (error) {
    throw new Error(
      normalizeSupabaseError(error, 'Unable to load application form options.')
    );
  }
}

/**
 * Live Supabase submission handler.
 * Inserts without .select() so public SELECT remains locked down by RLS.
 */
export async function submitCommitteeApplication(payload) {
  try {
    const supabase = getSupabaseClient();

    const { data: committee, error: committeeError } = await supabase
      .from('committees')
      .select('id, name, status')
      .eq('id', payload.committeeId)
      .maybeSingle();

    if (committeeError) {
      throw committeeError;
    }

    if (!committee) {
      throw new Error('The selected committee could not be found.');
    }

    if (committee.status !== 'open') {
      throw new Error(
        `Recruitment for ${committee.name} is currently closed and cannot accept applications.`
      );
    }

    const referenceId = buildReferenceId(committee.id);
    const submittedAt = payload.submittedAt || new Date().toISOString();

    const { error: insertError, status } = await supabase.from('applications').insert([
      {
        reference_id: referenceId,
        committee_id: committee.id,
        full_name: payload.fullName,
        department: payload.department,
        semester: Number(payload.semester),
        phone_number: payload.phoneNumber,
        email: payload.email,
        previous_experience: Boolean(payload.previousExperience),
        experience_description: payload.previousExperience
          ? payload.experienceDescription
          : null,
        submitted_at: submittedAt,
      },
    ]);

    if (insertError) {
      throw insertError;
    }

    if (typeof status === 'number' && (status < 200 || status >= 300)) {
      throw new Error('Application submission could not be confirmed by the database.');
    }

    return {
      success: true,
      mode: 'supabase',
      referenceId,
      submittedAt,
      committeeId: committee.id,
      committeeName: committee.name,
      applicantName: payload.fullName,
      message: 'Your application has been submitted successfully.',
    };
  } catch (error) {
    throw new Error(
      normalizeSupabaseError(
        error,
        'Unable to submit your application right now. Please try again.',
        {
          42501:
            'Recruitment for this committee is currently closed and cannot accept applications.',
        }
      )
    );
  }
}
