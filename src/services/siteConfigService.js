import { getSupabaseClient } from '../lib/supabase';
import { normalizeSupabaseError } from './api';

function normalizeContacts(row) {
  const list = Array.isArray(row.contacts)
    ? row.contacts
        .filter((entry) => entry && typeof entry.name === 'string' && typeof entry.phone === 'string')
        .map((entry) => ({
          name: entry.name.trim(),
          phone: entry.phone.trim(),
        }))
        .filter((entry) => entry.name && entry.phone)
    : [];

  if (list.length > 0) {
    return list;
  }

  if (row.contact_name && row.contact_phone) {
    return [
      {
        name: String(row.contact_name).trim(),
        phone: String(row.contact_phone).trim(),
      },
    ];
  }

  return [];
}

function mapSiteConfigRow(row) {
  const contacts = normalizeContacts(row);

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
    contacts,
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
