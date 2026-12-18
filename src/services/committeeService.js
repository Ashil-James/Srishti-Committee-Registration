import { getSupabaseClient } from '../lib/supabase';
import { normalizeSupabaseError } from './api';

export function mapCommitteeRow(row) {
  return {
    id: row.id,
    name: row.name,
    shortDescription: row.short_description,
    description: row.description,
    icon: row.icon,
    categories: Array.isArray(row.categories) ? row.categories : [],
    responsibilities: Array.isArray(row.responsibilities) ? row.responsibilities : [],
    skills: Array.isArray(row.skills) ? row.skills : [],
    status: row.status,
    featured: Boolean(row.featured),
  };
}

/**
 * Fetches all committees from Supabase ordered by sort_order.
 */
export async function fetchCommittees() {
  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase
      .from('committees')
      .select('*')
      .order('sort_order', { ascending: true });

    if (error) {
      throw error;
    }

    return (data || []).map(mapCommitteeRow);
  } catch (error) {
    throw new Error(
      normalizeSupabaseError(error, 'Unable to load organizing committees.')
    );
  }
}

/**
 * Fetches a single committee record by URL slug ID from Supabase.
 * Returns null if no matching committee exists.
 */
export async function fetchCommitteeById(committeeId) {
  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase
      .from('committees')
      .select('*')
      .eq('id', committeeId)
      .maybeSingle();

    if (error) {
      throw error;
    }

    return data ? mapCommitteeRow(data) : null;
  } catch (error) {
    throw new Error(
      normalizeSupabaseError(error, 'Unable to load committee details.')
    );
  }
}
