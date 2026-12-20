-- SRISHTI 2027 Committee Recruitment - Supabase Setup Script
-- Run this in Supabase SQL Editor (Dashboard -> SQL Editor -> New query).
-- Safe to re-run: preserves existing rows, committee statuses, and applications.

-- 1. Committees table (stores all organizing committees and live open/closed status)
create table if not exists public.committees (
  id text primary key,
  name text not null,
  short_description text not null,
  description text not null,
  icon text not null,
  categories text[] not null default '{}',
  responsibilities text[] not null default '{}',
  skills text[] not null default '{}',
  status text not null default 'open' check (status in ('open', 'closed')),
  featured boolean not null default false,
  sort_order smallint not null
);

-- 2. Applications table (stores submitted student applications)
create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  reference_id text not null unique,
  committee_id text not null references public.committees(id) on update cascade,
  full_name text not null,
  department text not null,
  semester smallint not null check (semester between 1 and 8),
  phone_number text not null check (phone_number ~ '^[6-9][0-9]{9}$'),
  email text not null,
  previous_experience boolean not null default false,
  experience_description text,
  review_status text not null default 'pending' check (review_status in ('pending', 'shortlisted', 'rejected')),
  submitted_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create index if not exists applications_committee_submitted_idx
  on public.applications (committee_id, submitted_at desc);

create index if not exists applications_submitted_idx
  on public.applications (submitted_at desc);

-- 3. FAQs table (stores all frequently asked questions and homepage preview flags)
create table if not exists public.faqs (
  id text primary key,
  question text not null,
  answer text not null,
  preview boolean not null default false,
  sort_order smallint not null default 0
);

-- 4. Academic departments table (populates the application form department select)
create table if not exists public.departments (
  id text primary key,
  name text not null unique,
  active boolean not null default true,
  sort_order smallint not null default 0
);

-- 5. Semesters table (populates the application form semester select)
create table if not exists public.semesters (
  value smallint primary key check (value between 1 and 8),
  label text not null,
  active boolean not null default true,
  sort_order smallint not null default 0
);

-- 6. Site configuration table (stores festival info, coordinator contact, and links)
create table if not exists public.site_config (
  id text primary key default 'default',
  brand_name text not null,
  edition_label text not null,
  eyebrow text not null,
  hero_subtitle text not null,
  institution_name text not null,
  institution_short text not null,
  location text not null,
  location_short text not null,
  copyright_text text not null,
  contact_name text not null,
  contact_phone text not null,
  contacts jsonb not null default '[]'::jsonb,
  email_placeholder text not null default 'you@saintgits.org',
  social_links jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.site_config
  add column if not exists contacts jsonb not null default '[]'::jsonb;

-- 7. Admin allowlist table tied to Supabase Auth users
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  username text,
  email text not null unique,
  created_at timestamptz not null default now()
);

alter table public.admins
  add column if not exists username text;

create unique index if not exists admins_username_lower_uidx
  on public.admins (lower(username))
  where username is not null;

-- 8. Helper functions for admin login resolution and RLS policies
create or replace function public.resolve_admin_login_email(p_identifier text)
returns text
language sql
stable
security definer
set search_path = public
as $$
  select email
  from public.admins
  where lower(username) = lower(trim(coalesce(p_identifier, '')))
     or lower(email) = lower(trim(coalesce(p_identifier, '')))
  limit 1;
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admins where user_id = auth.uid()
  );
$$;

-- 9. Enable Row Level Security (RLS)
alter table public.committees enable row level security;
alter table public.applications enable row level security;
alter table public.faqs enable row level security;
alter table public.departments enable row level security;
alter table public.semesters enable row level security;
alter table public.site_config enable row level security;
alter table public.admins enable row level security;

-- 10. Explicit schema & table grants for Supabase anon/authenticated roles
grant usage on schema public to anon, authenticated;
grant select on public.committees, public.faqs, public.departments, public.semesters, public.site_config to anon, authenticated;
grant insert on public.applications to anon, authenticated;
grant select, update on public.applications to authenticated;
grant insert, update, delete on public.committees, public.faqs, public.departments, public.semesters, public.site_config to authenticated;
grant select on public.admins to authenticated;
grant execute on function public.resolve_admin_login_email(text) to anon, authenticated;

-- 11. Policies: committees (public read; admins can manage)
drop policy if exists "Public can read committees" on public.committees;
create policy "Public can read committees"
  on public.committees for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins can update committees" on public.committees;
create policy "Admins can update committees"
  on public.committees for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins can insert committees" on public.committees;
create policy "Admins can insert committees"
  on public.committees for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "Admins can delete committees" on public.committees;
create policy "Admins can delete committees"
  on public.committees for delete
  to authenticated
  using (public.is_admin());

-- 12. Policies: applications (public insert ONLY for open committees; admins read/review)
drop policy if exists "Public can submit to open committees" on public.applications;
create policy "Public can submit to open committees"
  on public.applications for insert
  to anon, authenticated
  with check (
    exists (
      select 1
      from public.committees c
      where c.id = committee_id and c.status = 'open'
    )
  );

drop policy if exists "Admins can view applications" on public.applications;
create policy "Admins can view applications"
  on public.applications for select
  to authenticated
  using (public.is_admin());

drop policy if exists "Admins can update application review status" on public.applications;
create policy "Admins can update application review status"
  on public.applications for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- 13. Policies: faqs, departments, semesters, site_config (public read; admins manage)
drop policy if exists "Public can read faqs" on public.faqs;
create policy "Public can read faqs"
  on public.faqs for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins can manage faqs" on public.faqs;
create policy "Admins can manage faqs"
  on public.faqs for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Public can read departments" on public.departments;
create policy "Public can read departments"
  on public.departments for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins can manage departments" on public.departments;
create policy "Admins can manage departments"
  on public.departments for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Public can read semesters" on public.semesters;
create policy "Public can read semesters"
  on public.semesters for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins can manage semesters" on public.semesters;
create policy "Admins can manage semesters"
  on public.semesters for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Public can read site config" on public.site_config;
create policy "Public can read site config"
  on public.site_config for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins can manage site config" on public.site_config;
create policy "Admins can manage site config"
  on public.site_config for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- 14. Policies: admins (logged-in users can check only their own admin row)
drop policy if exists "Users can check own admin status" on public.admins;
create policy "Users can check own admin status"
  on public.admins for select
  to authenticated
  using (user_id = auth.uid());

-- 15. Seed all 23 official SRISHTI 2027 committees (preserves existing statuses if re-run)
insert into public.committees (
  id,
  name,
  short_description,
  description,
  icon,
  categories,
  responsibilities,
  skills,
  status,
  featured,
  sort_order
)
values
  ('invitation-follow-up', 'Invitation & Follow-up – Delegates and Guests', 'Manages guest invitations, follow-ups, and pre-event communication with invited speakers and delegates.', 'Looks after all outreach to invited speakers, chief guests, judges, and external delegates ahead of the fest—from sending formal invites and tracking confirmations to sharing arrival timings with the campus reception desk.', 'Mail', ARRAY['Administration & Coordination', 'Hospitality & Logistics']::text[], ARRAY['Draft and send invitations to chief guests, jury members, and external delegates.', 'Track RSVPs and follow up politely on confirmations and arrival details.', 'Share updated guest schedules with the Reception & Hospitality team.', 'Keep guest details accurate for stage introductions and seating plans.']::text[], ARRAY['Email writing', 'Follow-up tracking', 'Communication', 'Organization']::text[], 'open', false, 1),
  ('inauguration-stage-decoration', 'Inauguration & Stage Decoration', 'Plans and sets up the main stage backdrop, ceremonial arrangements, and venue decor.', 'Handles the visual setup of the inauguration ceremony and main stage—planning backdrops, seating layouts, lighting cues, and ceremonial essentials so the opening and valedictory sessions run smoothly.', 'Sparkles', ARRAY['Creative & Media', 'Event & Stage']::text[], ARRAY['Plan the stage backdrop, floral arrangements, and ceremonial setup.', 'Arrange inaugural props, lamp-lighting items, and guest seating order.', 'Coordinate stage readiness with Compering and Sound teams ahead of sessions.', 'Do a final venue check before guests arrive on stage.']::text[], ARRAY['Stage design', 'Decor setup', 'Visual sense', 'Teamwork']::text[], 'open', true, 2),
  ('bulletin-printing', 'Bulletin Printing', 'Coordinates print layouts, vendor proofs, and campus distribution of event bulletins.', 'Works between the content team and print vendors to get event bulletins printed on time, checking paper proofs and organizing distribution across campus desks and exhibition zones.', 'Printer', ARRAY['Creative & Media', 'Administration & Coordination']::text[], ARRAY['Finalize print specs, paper stock, and print run quantities with vendors.', 'Check sample proofs for print quality and layout alignment before printing.', 'Distribute printed bulletins to registration desks, jury rooms, and halls.']::text[], ARRAY['Print coordination', 'Vendor follow-up', 'Proof checking', 'Scheduling']::text[], 'closed', false, 3),
  ('brochure-trophies-mementos', 'Brochure, Trophies & Mementos', 'Handles printing of the event brochure along with sourcing trophies and guest mementos.', 'Takes care of getting the official brochure printed and sourcing trophies, plaques, and mementos for winners and invited guests—making sure engravings, counts, and prize handovers are ready for valedictory.', 'Award', ARRAY['Creative & Media', 'Administration & Coordination']::text[], ARRAY['Coordinate brochure printing schedules with designers and print partners.', 'Source trophies and guest mementos and double-check all engravings.', 'Keep prizes organized and ready backstage for the award ceremony.']::text[], ARRAY['Procurement', 'Inventory tracking', 'Attention to detail', 'Coordination']::text[], 'open', false, 4),
  ('brochure-bulletin-content-editing', 'Brochure & Bulletin Content Editing', 'Writes, proofreads, and organizes all copy that goes into event brochures and bulletins.', 'Collects write-ups, faculty notes, schedules, and track details from different teams, then edits and proofreads everything before it goes to layout and print.', 'FileEdit', ARRAY['Creative & Media', 'Administration & Coordination']::text[], ARRAY['Gather event write-ups, schedules, and messages from faculty and student leads.', 'Proofread drafts for spelling, names, and consistent formatting.', 'Sign off final text with design and printing teams ahead of deadlines.']::text[], ARRAY['Editing', 'Proofreading', 'Copywriting', 'Attention to detail']::text[], 'open', false, 5),
  ('website-content', 'Website & Content', 'Builds and updates the Srishti website, event schedules, and online announcements.', 'Keeps the official Srishti web pages accurate and up to date—publishing schedules, registration links, rules, and notices while ensuring pages stay fast and mobile-friendly.', 'Globe', ARRAY['Technical & Digital', 'Creative & Media']::text[], ARRAY['Update event pages, schedules, and recruitment notices on the Srishti site.', 'Keep links, mobile layouts, and page copy clean and accurate.', 'Work with Registration and Technical Evaluation leads on live updates.']::text[], ARRAY['Web development', 'UI/UX', 'Content updates', 'Git workflow']::text[], 'open', true, 6),
  ('technical-evaluation', 'Technical Evaluation Committee', 'Coordinates judging schedules, evaluation sheets, and panel support across project tracks.', 'Supports the project judging workflow during Srishti—preparing score sheets, guiding jury panels to assigned project stalls, and collecting verified scores for final results.', 'ClipboardCheck', ARRAY['Technical & Digital', 'Administration & Coordination']::text[], ARRAY['Prepare judging sheets, track lists, and evaluation schedules.', 'Escort external and faculty judges to project stalls across tracks.', 'Collect and verify score sheets before passing results to Certification.']::text[], ARRAY['Technical literacy', 'Spreadsheets', 'Jury coordination', 'Accuracy']::text[], 'open', false, 7),
  ('srishti-startup-expo', 'Srishti Startup Expo', 'Coordinates visiting startups, expo stall allocation, and live demo slots.', 'Runs the Startup Expo zone—coordinating with participating student and regional startups on stall requirements, power access, setup timings, and visitor flow.', 'Lightbulb', ARRAY['Technical & Digital', 'Event & Stage']::text[], ARRAY['Coordinate with participating startups on booth setup and hardware needs.', 'Manage stall numbering and demo timings inside the expo hall.', 'Work with Venue Coordination and Hospitality teams on exhibitor support.']::text[], ARRAY['Exhibitor support', 'Event operations', 'Communication', 'Planning']::text[], 'open', true, 8),
  ('photography-videography', 'Photography & Videography', 'Covers keynotes, project demos, startup stalls, and campus moments across the fest.', 'Documents the two days of Srishti in photos and short video clips—covering inauguration, project exhibitions, judging rounds, and prize distribution, plus sorting edited shots for sharing.', 'Camera', ARRAY['Creative & Media']::text[], ARRAY['Cover main stage ceremonies, project halls, and startup showcases.', 'Capture candid team, judge, and participant interactions.', 'Sort, color-correct, and deliver photos and reels promptly after sessions.']::text[], ARRAY['Photography', 'Videography', 'Editing', 'Framing']::text[], 'open', true, 9),
  ('transportation', 'Transportation', 'Arranges campus pickups, drop-offs, and travel logistics for guests and delegates.', 'Plans and tracks vehicle schedules for invited judges, speakers, and visiting teams—staying in touch with drivers and the hospitality team so pickups run on time.', 'Bus', ARRAY['Hospitality & Logistics']::text[], ARRAY['Schedule pickups and drops from nearby stations and accommodation points.', 'Coordinate vehicle timing with drivers and guest escort volunteers.', 'Handle urgent campus transport requests during event days.']::text[], ARRAY['Route scheduling', 'Logistics', 'Communication', 'Quick thinking']::text[], 'open', false, 10),
  ('accommodation', 'Accommodation', 'Organizes stay rooms, check-in lists, and support for outstation guests and teams.', 'Manages room allocations and check-ins for visiting delegates and outstation participants, making sure rooms are ready before arrival and check-outs go smoothly.', 'Hotel', ARRAY['Hospitality & Logistics']::text[], ARRAY['Prepare room allocation lists for outstation teams and invited guests.', 'Check room readiness and coordinate basic amenities ahead of arrival.', 'Stay synced with Reception and Transportation on arrival timings.']::text[], ARRAY['Room planning', 'Guest support', 'Record keeping', 'Coordination']::text[], 'open', false, 11),
  ('food-refreshments', 'Food & Refreshments', 'Manages meal timings, refreshment counters, and food coupons during the event.', 'Organizes breakfast, lunch, and tea/snack distribution for guests, judges, participating teams, and volunteers—keeping counters stocked and queues moving cleanly.', 'Utensils', ARRAY['Hospitality & Logistics']::text[], ARRAY['Track meal headcounts, coupons, and serving timings across event days.', 'Coordinate refreshment service for jury rooms and VIP lounges.', 'Keep food counters orderly and well-stocked during peak break hours.']::text[], ARRAY['Catering coordination', 'Headcount tracking', 'Operations', 'Teamwork']::text[], 'open', false, 12),
  ('reception-hospitality', 'Reception & Hospitality', 'Welcomes guests, judges, and visiting teams at campus entry points and help desks.', 'Acts as the first point of contact on campus—greeting invited dignitaries and visiting students, helping them find registration or exhibition halls, and coordinating guest badges.', 'Handshake', ARRAY['Hospitality & Logistics', 'Event & Stage']::text[], ARRAY['Manage main reception desks and welcome visiting guests and participants.', 'Direct teams to registration counters, project halls, and main stages.', 'Coordinate welcome kits and handoffs with Accommodation and Transport teams.']::text[], ARRAY['Communication', 'Front-desk support', 'Etiquette', 'Multitasking']::text[], 'open', true, 13),
  ('compering', 'Compering', 'Hosts formal ceremonies, announcements, and transitions across main stage events.', 'Writes stage scripts and hosts the inauguration, guest sessions, and valedictory ceremony—keeping audiences informed and transitions crisp throughout the schedule.', 'Mic', ARRAY['Event & Stage', 'Creative & Media']::text[], ARRAY['Prepare speaker introductions, ceremony scripts, and schedule announcements.', 'Host main-stage sessions cleanly and keep timings on track.', 'Coordinate stage cues closely with Stage Decoration and Sound teams.']::text[], ARRAY['Public speaking', 'Stage presence', 'Script writing', 'Composure']::text[], 'open', false, 14),
  ('registration', 'Registration', 'Runs participant check-ins, ID verification, and kit handover at registration desks.', 'Handles on-spot check-in and team verification for 300+ participating teams—checking IDs, handing out participant badges and kits, and keeping final attendance sheets accurate.', 'ClipboardList', ARRAY['Administration & Coordination', 'Event & Stage']::text[], ARRAY['Verify participant IDs and team registrations at morning check-in desks.', 'Hand out team badges, stall numbers, and participant kits.', 'Share confirmed attendance rosters with Evaluation and Certification teams.']::text[], ARRAY['Desk management', 'Data checking', 'Fast check-in', 'Communication']::text[], 'open', false, 15),
  ('pavilion-stage-sound', 'Pavilion Stage & Sound', 'Manages sound systems, microphones, projectors, and AV setups across stage venues.', 'Handles mic checks, audio levels, slide decks, and stage lighting at pavilion venues—ensuring speakers, hosts, and presenters have reliable sound and display feeds.', 'AudioLines', ARRAY['Event & Stage', 'Technical & Digital']::text[], ARRAY['Set up and test microphones, speakers, and projectors before each session.', 'Switch presentation slides and handle audio cues during programmes.', 'Troubleshoot any on-stage AV or cable issues quickly.']::text[], ARRAY['Audio systems', 'AV setup', 'Troubleshooting', 'Cue timing']::text[], 'open', false, 16),
  ('venue-coordination', 'Venue Coordination', 'Sets up exhibition spaces, stall layouts, power extensions, and campus signage.', 'Maps out where every project booth, poster board, and session sits across campus—arranging tables, chairs, power strips, and directional signs before teams arrive.', 'MapPin', ARRAY['Hospitality & Logistics', 'Event & Stage']::text[], ARRAY['Plan booth numbering, floor maps, and directional signage across blocks.', 'Arrange tables, display boards, and power extensions in exhibition halls.', 'Check venue readiness early and handle space needs during the event.']::text[], ARRAY['Floor planning', 'Field logistics', 'Setup work', 'Problem solving']::text[], 'open', true, 17),
  ('documentation', 'Documentation', 'Compiles event reports, attendance records, winner logs, and official archives.', 'Gathers verified participant counts, session notes, winner lists, and selected photos across committees to put together the clean post-event archive and summary report.', 'Files', ARRAY['Administration & Coordination']::text[], ARRAY['Collect attendance figures, event summaries, and winner records from leads.', 'Organize shared folders for official schedules, lists, and media archives.', 'Draft the final post-event report for college records.']::text[], ARRAY['Report writing', 'File organization', 'Data collation', 'Accuracy']::text[], 'open', false, 18),
  ('certification', 'Certification', 'Prepares, verifies, and distributes participation and merit certificates.', 'Cross-checks participant, winner, and volunteer name lists from Registration and Evaluation teams, prepares certificates without spelling errors, and manages distribution counters.', 'BadgeCheck', ARRAY['Administration & Coordination']::text[], ARRAY['Verify participant and winner spellings against registration records.', 'Coordinate certificate layout, printing or digital issue, and signing.', 'Run certificate distribution counters and track pending collections.']::text[], ARRAY['Data verification', 'Spreadsheets', 'Detail checking', 'Organization']::text[], 'closed', false, 19),
  ('school-poster-project', 'School Poster & Project', 'Coordinates school-level poster competitions and visiting school student teams.', 'Looks after visiting school students and accompanying teachers—handling their check-in, setting up poster boards and demo tables, and guiding them through the campus schedule.', 'School', ARRAY['Technical & Digital', 'Event & Stage']::text[], ARRAY['Set up display boards and demo tables for school poster and project entries.', 'Help visiting school students and teachers with check-in and directions.', 'Coordinate judging rounds and certificate handover for school tracks.']::text[], ARRAY['Student mentoring', 'Track setup', 'Clear communication', 'Patience']::text[], 'open', false, 20),
  ('student-volunteers', 'Student Volunteers', 'Organizes volunteer shifts, hall support, and on-ground assistance across campus.', 'Coordinates volunteer rosters across exhibition blocks, help desks, and stages—making sure every area has enough hands during busy check-in and judging windows.', 'Users', ARRAY['Event & Stage', 'Administration & Coordination']::text[], ARRAY['Assign shift timings and zone duties for event-day volunteers.', 'Brief volunteers on venue layouts, schedules, and coordinator contacts.', 'Step in quickly wherever extra on-ground support is needed.']::text[], ARRAY['Roster planning', 'Team coordination', 'Reliability', 'Campus knowledge']::text[], 'open', false, 21),
  ('internal-project-exhibition', 'Internal Project Exhibition', 'Coordinates internal Saintgits student project stalls and demo schedules.', 'Organizes the internal engineering exhibition for Saintgits students—coordinating stall assignments across departments, setup rules, and demo readiness alongside the main fest.', 'Presentation', ARRAY['Technical & Digital', 'Event & Stage']::text[], ARRAY['Coordinate stall lists and department participation for internal teams.', 'Check space, table, and power readiness inside internal project zones.', 'Align internal demo timings with Technical Evaluation and Venue teams.']::text[], ARRAY['Department liaison', 'Exhibition prep', 'Scheduling', 'Coordination']::text[], 'open', false, 22),
  ('entertainment', 'Entertainment', 'Coordinates live performances, music, cultural segments, and audience engagement activities across the fest.', 'Plans and runs the entertainment lineup at Srishti—coordinating student performers, music and cultural slots, fun stage segments, and sound or stage handoffs to keep energy high between technical sessions.', 'Music', ARRAY['Event & Stage', 'Creative & Media']::text[], ARRAY['Curate and schedule live performances, music sets, and interactive audience segments.', 'Coordinate artist lineups, rehearsal timings, and backstage readiness.', 'Work closely with Compering and Pavilion Stage & Sound teams on smooth cues.', 'Manage stage transitions and performer check-ins during event days.']::text[], ARRAY['Event planning', 'Performer coordination', 'Stage management', 'Teamwork']::text[], 'open', false, 23)
on conflict (id) do nothing;

-- 16. Seed official FAQs
insert into public.faqs (id, question, answer, preview, sort_order)
values
  ('who-can-apply', 'Who can apply for Srishti 2027?', 'Any current student at Saintgits College of Engineering can apply. Check each committee’s page for its responsibilities and helpful skills.', true, 1),
  ('previous-experience', 'Do I need previous experience?', 'No. Every committee welcomes first-time applicants. If you’ve helped organize Srishti before, briefly describe your role on the form.', true, 2),
  ('multiple-committees', 'Can I apply to more than one committee?', 'Start with your first choice. If you’d like to apply to another team, check with the student coordinator before submitting a second application.', true, 3),
  ('selection-process', 'How are students selected?', 'Committee leads consider your interests and availability, along with the mix of departments on each team.', true, 4),
  ('interview-details', 'Will there be an interview?', 'Some teams arrange a short informal chat or orientation call. Your coordinator will let you know if you need to attend.', false, 5),
  ('announcement-timeline', 'When will I hear back?', 'Once the team finishes reviewing applications, the coordinator will contact shortlisted students by email or phone.', false, 6)
on conflict (id) do nothing;

-- 17. Seed academic departments
insert into public.departments (id, name, active, sort_order)
values
  ('cse', 'Computer Science and Engineering', true, 1),
  ('cse-aiml', 'Computer Science and Engineering (AI & ML)', true, 2),
  ('ece', 'Electronics and Communication Engineering', true, 3),
  ('eee', 'Electrical and Electronics Engineering', true, 4),
  ('me', 'Mechanical Engineering', true, 5),
  ('ce', 'Civil Engineering', true, 6),
  ('che', 'Chemical Engineering', true, 7),
  ('ra', 'Robotics and Automation', true, 8),
  ('ft', 'Food Technology', true, 9),
  ('mca', 'Master of Computer Applications (MCA)', true, 10),
  ('mba', 'Master of Business Administration (MBA)', true, 11),
  ('other', 'Other', true, 12)
on conflict (id) do nothing;

-- 18. Seed semesters 1 to 8
insert into public.semesters (value, label, active, sort_order)
values
  (1, 'Semester 1', true, 1),
  (2, 'Semester 2', true, 2),
  (3, 'Semester 3', true, 3),
  (4, 'Semester 4', true, 4),
  (5, 'Semester 5', true, 5),
  (6, 'Semester 6', true, 6),
  (7, 'Semester 7', true, 7),
  (8, 'Semester 8', true, 8)
on conflict (value) do nothing;

-- 19. Seed site configuration
insert into public.site_config (
  id,
  brand_name,
  edition_label,
  eyebrow,
  hero_subtitle,
  institution_name,
  institution_short,
  location,
  location_short,
  copyright_text,
  contact_name,
  contact_phone,
  contacts,
  email_placeholder,
  social_links
)
values (
  'default',
  'SRISHTI 2027',
  '12th National Level Technical Fest',
  'Srishti 2027 · Committee recruitment',
  'Join the student teams behind the 12th National Technical Fest at Saintgits College of Engineering.',
  'Saintgits College of Engineering (Autonomous)',
  'Saintgits College of Engineering',
  'Kottayam, Kerala',
  'Saintgits, Kottayam',
  '© 2027 SRISHTI',
  'Alphin D Thomas',
  '+91 90379 65019',
  '[{"name": "Alphin D Thomas", "phone": "+91 90379 65019"}, {"name": "Richa Mariyam Joby", "phone": "+91 86067 03741"}]'::jsonb,
  'you@saintgits.org',
  '[{"id": "website", "label": "saintgits.org", "href": "https://saintgits.org"}, {"id": "instagram", "label": "Instagram", "href": "#social-instagram"}, {"id": "linkedin", "label": "LinkedIn", "href": "#social-linkedin"}]'::jsonb
)
on conflict (id) do nothing;

update public.site_config
set contacts = '[{"name": "Alphin D Thomas", "phone": "+91 90379 65019"}, {"name": "Richa Mariyam Joby", "phone": "+91 86067 03741"}]'::jsonb,
    updated_at = now()
where id = 'default'
  and contacts = '[]'::jsonb;

-- 20. Seed default SRISHTI admin account (Admin_Srishti_Committee / Srishti@2027)
create extension if not exists pgcrypto;

do $$
declare
  v_username constant text := 'Admin_Srishti_Committee';
  v_email constant text := 'admin_srishti_committee@srishti2027.org';
  v_password constant text := 'Srishti@2027';
  v_user_id uuid;
  v_password_hash text;
begin
  perform set_config('search_path', 'public, auth, extensions', true);

  v_password_hash := crypt(v_password, gen_salt('bf'));

  select a.user_id
    into v_user_id
  from public.admins a
  where lower(a.username) = lower(v_username)
     or lower(a.email) = lower(v_email)
  limit 1;

  if v_user_id is null then
    select u.id
      into v_user_id
    from auth.users u
    where lower(u.email) = lower(v_email)
    limit 1;
  end if;

  if v_user_id is null then
    v_user_id := gen_random_uuid();

    insert into auth.users (
      instance_id,
      id,
      aud,
      role,
      email,
      encrypted_password,
      email_confirmed_at,
      last_sign_in_at,
      raw_app_meta_data,
      raw_user_meta_data,
      created_at,
      updated_at,
      confirmation_token,
      recovery_token,
      email_change,
      email_change_token_new,
      email_change_token_current,
      email_change_confirm_status,
      phone_change,
      phone_change_token,
      reauthentication_token,
      is_sso_user,
      is_anonymous
    )
    values (
      '00000000-0000-0000-0000-000000000000',
      v_user_id,
      'authenticated',
      'authenticated',
      v_email,
      v_password_hash,
      now(),
      now(),
      '{"provider":"email","providers":["email"]}'::jsonb,
      jsonb_build_object('username', v_username, 'role', 'admin'),
      now(),
      now(),
      '',
      '',
      '',
      '',
      '',
      0,
      '',
      '',
      '',
      false,
      false
    );
  else
    update auth.users
    set
      email = v_email,
      encrypted_password = v_password_hash,
      email_confirmed_at = coalesce(email_confirmed_at, now()),
      raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"provider":"email","providers":["email"]}'::jsonb,
      raw_user_meta_data = coalesce(raw_user_meta_data, '{}'::jsonb) || jsonb_build_object('username', v_username, 'role', 'admin'),
      confirmation_token = coalesce(confirmation_token, ''),
      recovery_token = coalesce(recovery_token, ''),
      email_change = coalesce(email_change, ''),
      email_change_token_new = coalesce(email_change_token_new, ''),
      email_change_token_current = coalesce(email_change_token_current, ''),
      email_change_confirm_status = coalesce(email_change_confirm_status, 0),
      phone_change = coalesce(phone_change, ''),
      phone_change_token = coalesce(phone_change_token, ''),
      reauthentication_token = coalesce(reauthentication_token, ''),
      is_sso_user = coalesce(is_sso_user, false),
      is_anonymous = coalesce(is_anonymous, false),
      updated_at = now()
    where id = v_user_id;
  end if;

  if not exists (
    select 1
    from auth.identities i
    where i.user_id = v_user_id
      and i.provider = 'email'
  ) then
    insert into auth.identities (
      id,
      user_id,
      identity_data,
      provider,
      provider_id,
      last_sign_in_at,
      created_at,
      updated_at
    )
    values (
      gen_random_uuid(),
      v_user_id,
      jsonb_build_object(
        'sub', v_user_id::text,
        'email', v_email,
        'email_verified', true,
        'phone_verified', false
      ),
      'email',
      v_user_id::text,
      now(),
      now(),
      now()
    );
  else
    update auth.identities
    set
      identity_data = coalesce(identity_data, '{}'::jsonb) || jsonb_build_object(
        'sub', v_user_id::text,
        'email', v_email,
        'email_verified', true,
        'phone_verified', false
      ),
      updated_at = now()
    where user_id = v_user_id
      and provider = 'email';
  end if;

  insert into public.admins (user_id, username, email)
  values (v_user_id, v_username, v_email)
  on conflict (user_id) do update
  set
    username = excluded.username,
    email = excluded.email;
end $$;
