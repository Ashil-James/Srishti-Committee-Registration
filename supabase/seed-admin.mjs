import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { createClient } from '@supabase/supabase-js';

function loadDotEnv() {
  const envPath = resolve(process.cwd(), '.env');
  if (!existsSync(envPath)) return;

  const lines = readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIndex = trimmed.indexOf('=');
    if (eqIndex <= 0) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    const rawValue = trimmed.slice(eqIndex + 1).trim();
    const value = rawValue.replace(/^['"]|['"]$/g, '');
    if (!(key in process.env)) {
      process.env[key] = value;
    }
  }
}

loadDotEnv();

const supabaseUrl = (process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '').trim();
const serviceRoleKey = (
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.SUPABASE_SECRET_KEY ||
  ''
).trim();

const adminUsername = process.env.ADMIN_USERNAME || 'Admin_Srishti_Committee';
const adminEmail =
  process.env.ADMIN_EMAIL || 'admin_srishti_committee@srishti2026.org';
const adminPassword = process.env.ADMIN_PASSWORD || 'Srishti@2026';

if (!supabaseUrl || !serviceRoleKey) {
  console.error(
    'Missing SUPABASE_URL (or VITE_SUPABASE_URL) and SUPABASE_SERVICE_ROLE_KEY (or SUPABASE_SECRET_KEY).'
  );
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

async function findUserByEmail(email) {
  let page = 1;
  const perPage = 200;

  while (true) {
    const { data, error } = await supabase.auth.admin.listUsers({ page, perPage });
    if (error) throw error;

    const users = data?.users || [];
    const match = users.find((u) => u.email?.toLowerCase() === email.toLowerCase());
    if (match) return match;
    if (users.length < perPage) return null;
    page += 1;
  }
}

async function main() {
  let user = await findUserByEmail(adminEmail);

  if (user) {
    const { data, error } = await supabase.auth.admin.updateUserById(user.id, {
      password: adminPassword,
      email_confirm: true,
      user_metadata: {
        ...(user.user_metadata || {}),
        username: adminUsername,
        role: 'admin',
      },
    });
    if (error) throw error;
    user = data.user;
    console.log(`Updated Supabase Auth user for ${adminUsername} (${user.id}).`);
  } else {
    const { data, error } = await supabase.auth.admin.createUser({
      email: adminEmail,
      password: adminPassword,
      email_confirm: true,
      user_metadata: {
        username: adminUsername,
        role: 'admin',
      },
    });
    if (error) throw error;
    user = data.user;
    console.log(`Created Supabase Auth user for ${adminUsername} (${user.id}).`);
  }

  const { error: adminError } = await supabase.from('admins').upsert(
    {
      user_id: user.id,
      username: adminUsername,
      email: adminEmail,
    },
    { onConflict: 'user_id' }
  );

  if (adminError) throw adminError;
  console.log(`Synced public.admins entry for ${adminUsername} (${adminEmail}).`);
}

main().catch((err) => {
  console.error('Failed to seed admin:', err.message || err);
  process.exit(1);
});
