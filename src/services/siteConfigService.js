import { getSupabaseClient } from '../lib/supabase';
import { normalizeSupabaseError } from './api';

function mapSiteConfigRow(row) {
  return {
    id: row.id,
    brandName: row.brand_name,
    editionLabel: row.edition_label,
    eyebrow: row.eyebrow,
    heroSubtitle: row.hero_subtitle,
    institutionName: row.institution_name,
    institutionShort: row.institution_short,
    location: row.location,
    locationShort: row.location_short,
    copyrightText: row.copyright_text,
    contactName: row.contact_name,
    contactPhone: row.contact_phone,
    emailPlaceholder: row.email_placeholder,
    socialLinks: Array.isArray(row.social_links) ? row.social_links : [],
  };
}

/**
 * Fetches global festival, institution, and coordinator contact config from Supabase.
 */
export async function fetchSiteConfig() {
  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase
      .from('site_config')
      .select('*')
      .eq('id', 'default')
      .maybeSingle();

    if (error) {
      throw error;
    }

    return data ? mapSiteConfigRow(data) : null;
  } catch (error) {
    throw new Error(
      normalizeSupabaseError(error, 'Unable to load site configuration.')
    );
  }
}
