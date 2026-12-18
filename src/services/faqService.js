import { getSupabaseClient } from '../lib/supabase';
import { normalizeSupabaseError } from './api';

function mapFaqRow(row) {
  return {
    id: row.id,
    question: row.question,
    answer: row.answer,
    preview: Boolean(row.preview),
  };
}

/**
 * Fetches all FAQs from Supabase ordered by sort_order.
 */
export async function fetchFaqs() {
  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase
      .from('faqs')
      .select('id, question, answer, preview, sort_order')
      .order('sort_order', { ascending: true });

    if (error) {
      throw error;
    }

    return (data || []).map(mapFaqRow);
  } catch (error) {
    throw new Error(
      normalizeSupabaseError(error, 'Unable to load frequently asked questions.')
    );
  }
}
