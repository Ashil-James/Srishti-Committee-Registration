/**
 * Official centralized committee data for SRISHTI 2026 (All 22 Committees).
 *
 * Configuration notes:
 * - status: 'open' or 'closed' controls live application availability.
 * - featured: true selects committees displayed on the homepage.
 */

export const COMMITTEE_CATEGORIES = [
  'All',
  'Technical & Digital',
  'Creative & Media',
  'Event & Stage',
  'Hospitality & Logistics',
  'Administration & Coordination',
];

export const COMMITTEES = [
  {
    id: 'invitation-follow-up',
    name: 'Invitation & Follow-up – Delegates and Guests',
    shortDescription:
      'Manages guest invitations, follow-ups, and pre-event communication with invited speakers and delegates.',
    description:
      'Looks after all outreach to invited speakers, chief guests, judges, and external delegates ahead of the fest—from sending formal invites and tracking confirmations to sharing arrival timings with the campus reception desk.',
    icon: 'Mail',
    categories: ['Administration & Coordination', 'Hospitality & Logistics'],
    responsibilities: [
      'Draft and send invitations to chief guests, jury members, and external delegates.',
      'Track RSVPs and follow up politely on confirmations and arrival details.',
      'Share updated guest schedules with the Reception & Hospitality team.',
      'Keep guest details accurate for stage introductions and seating plans.',
    ],
    skills: ['Email writing', 'Follow-up tracking', 'Communication', 'Organization'],
    status: 'open',
    featured: false,
  },
  {
    id: 'inauguration-stage-decoration',
    name: 'Inauguration & Stage Decoration',
    shortDescription:
      'Plans and sets up the main stage backdrop, ceremonial arrangements, and venue decor.',
    description:
      'Handles the visual setup of the inauguration ceremony and main stage—planning backdrops, seating layouts, lighting cues, and ceremonial essentials so the opening and valedictory sessions run smoothly.',
    icon: 'Sparkles',
    categories: ['Creative & Media', 'Event & Stage'],
    responsibilities: [
      'Plan the stage backdrop, floral arrangements, and ceremonial setup.',
      'Arrange inaugural props, lamp-lighting items, and guest seating order.',
      'Coordinate stage readiness with Compering and Sound teams ahead of sessions.',
      'Do a final venue check before guests arrive on stage.',
    ],
    skills: ['Stage design', 'Decor setup', 'Visual sense', 'Teamwork'],
    status: 'open',
    featured: true,
  },
  {
    id: 'bulletin-printing',
    name: 'Bulletin Printing',
    shortDescription:
      'Coordinates print layouts, vendor proofs, and campus distribution of event bulletins.',
    description:
      'Works between the content team and print vendors to get event bulletins printed on time, checking paper proofs and organizing distribution across campus desks and exhibition zones.',
    icon: 'Printer',
    categories: ['Creative & Media', 'Administration & Coordination'],
    responsibilities: [
      'Finalize print specs, paper stock, and print run quantities with vendors.',
      'Check sample proofs for print quality and layout alignment before printing.',
      'Distribute printed bulletins to registration desks, jury rooms, and halls.',
    ],
    skills: ['Print coordination', 'Vendor follow-up', 'Proof checking', 'Scheduling'],
    status: 'closed',
    featured: false,
  },
  {
    id: 'brochure-trophies-mementos',
    name: 'Brochure, Trophies & Mementos',
    shortDescription:
      'Handles printing of the event brochure along with sourcing trophies and guest mementos.',
    description:
      'Takes care of getting the official brochure printed and sourcing trophies, plaques, and mementos for winners and invited guests—making sure engravings, counts, and prize handovers are ready for valedictory.',
    icon: 'Award',
    categories: ['Creative & Media', 'Administration & Coordination'],
    responsibilities: [
      'Coordinate brochure printing schedules with designers and print partners.',
      'Source trophies and guest mementos and double-check all engravings.',
      'Keep prizes organized and ready backstage for the award ceremony.',
    ],
    skills: ['Procurement', 'Inventory tracking', 'Attention to detail', 'Coordination'],
    status: 'open',
    featured: false,
  },
  {
    id: 'brochure-bulletin-content-editing',
    name: 'Brochure & Bulletin Content Editing',
    shortDescription:
      'Writes, proofreads, and organizes all copy that goes into event brochures and bulletins.',
    description:
      'Collects write-ups, faculty notes, schedules, and track details from different teams, then edits and proofreads everything before it goes to layout and print.',
    icon: 'FileEdit',
    categories: ['Creative & Media', 'Administration & Coordination'],
    responsibilities: [
      'Gather event write-ups, schedules, and messages from faculty and student leads.',
      'Proofread drafts for spelling, names, and consistent formatting.',
      'Sign off final text with design and printing teams ahead of deadlines.',
    ],
    skills: ['Editing', 'Proofreading', 'Copywriting', 'Attention to detail'],
    status: 'open',
    featured: false,
  },
  {
    id: 'website-content',
    name: 'Website & Content',
    shortDescription:
      'Builds and updates the Srishti website, event schedules, and online announcements.',
    description:
      'Keeps the official Srishti web pages accurate and up to date—publishing schedules, registration links, rules, and notices while ensuring pages stay fast and mobile-friendly.',
    icon: 'Globe',
    categories: ['Technical & Digital', 'Creative & Media'],
    responsibilities: [
      'Update event pages, schedules, and recruitment notices on the Srishti site.',
      'Keep links, mobile layouts, and page copy clean and accurate.',
      'Work with Registration and Technical Evaluation leads on live updates.',
    ],
    skills: ['Web development', 'UI/UX', 'Content updates', 'Git workflow'],
    status: 'open',
    featured: true,
  },
  {
    id: 'technical-evaluation',
    name: 'Technical Evaluation Committee',
    shortDescription:
      'Coordinates judging schedules, evaluation sheets, and panel support across project tracks.',
    description:
      'Supports the project judging workflow during Srishti—preparing score sheets, guiding jury panels to assigned project stalls, and collecting verified scores for final results.',
    icon: 'ClipboardCheck',
    categories: ['Technical & Digital', 'Administration & Coordination'],
    responsibilities: [
      'Prepare judging sheets, track lists, and evaluation schedules.',
      'Escort external and faculty judges to project stalls across tracks.',
      'Collect and verify score sheets before passing results to Certification.',
    ],
    skills: ['Technical literacy', 'Spreadsheets', 'Jury coordination', 'Accuracy'],
    status: 'open',
    featured: false,
  },
  {
    id: 'srishti-startup-expo',
    name: 'Srishti Startup Expo',
    shortDescription:
      'Coordinates visiting startups, expo stall allocation, and live demo slots.',
    description:
      'Runs the Startup Expo zone—coordinating with participating student and regional startups on stall requirements, power access, setup timings, and visitor flow.',
    icon: 'Lightbulb',
    categories: ['Technical & Digital', 'Event & Stage'],
    responsibilities: [
      'Coordinate with participating startups on booth setup and hardware needs.',
      'Manage stall numbering and demo timings inside the expo hall.',
      'Work with Venue Coordination and Hospitality teams on exhibitor support.',
    ],
    skills: ['Exhibitor support', 'Event operations', 'Communication', 'Planning'],
    status: 'open',
    featured: true,
  },
  {
    id: 'photography-videography',
    name: 'Photography & Videography',
    shortDescription:
      'Covers keynotes, project demos, startup stalls, and campus moments across the fest.',
    description:
      'Documents the two days of Srishti in photos and short video clips—covering inauguration, project exhibitions, judging rounds, and prize distribution, plus sorting edited shots for sharing.',
    icon: 'Camera',
    categories: ['Creative & Media'],
    responsibilities: [
      'Cover main stage ceremonies, project halls, and startup showcases.',
      'Capture candid team, judge, and participant interactions.',
      'Sort, color-correct, and deliver photos and reels promptly after sessions.',
    ],
    skills: ['Photography', 'Videography', 'Editing', 'Framing'],
    status: 'open',
    featured: true,
  },
  {
    id: 'transportation',
    name: 'Transportation',
    shortDescription:
      'Arranges campus pickups, drop-offs, and travel logistics for guests and delegates.',
    description:
      'Plans and tracks vehicle schedules for invited judges, speakers, and visiting teams—staying in touch with drivers and the hospitality team so pickups run on time.',
    icon: 'Bus',
    categories: ['Hospitality & Logistics'],
    responsibilities: [
      'Schedule pickups and drops from nearby stations and accommodation points.',
      'Coordinate vehicle timing with drivers and guest escort volunteers.',
      'Handle urgent campus transport requests during event days.',
    ],
    skills: ['Route scheduling', 'Logistics', 'Communication', 'Quick thinking'],
    status: 'open',
    featured: false,
  },
  {
    id: 'accommodation',
    name: 'Accommodation',
    shortDescription:
      'Organizes stay rooms, check-in lists, and support for outstation guests and teams.',
    description:
      'Manages room allocations and check-ins for visiting delegates and outstation participants, making sure rooms are ready before arrival and check-outs go smoothly.',
    icon: 'Hotel',
    categories: ['Hospitality & Logistics'],
    responsibilities: [
      'Prepare room allocation lists for outstation teams and invited guests.',
      'Check room readiness and coordinate basic amenities ahead of arrival.',
      'Stay synced with Reception and Transportation on arrival timings.',
    ],
    skills: ['Room planning', 'Guest support', 'Record keeping', 'Coordination'],
    status: 'open',
    featured: false,
  },
  {
    id: 'food-refreshments',
    name: 'Food & Refreshments',
    shortDescription:
      'Manages meal timings, refreshment counters, and food coupons during the event.',
    description:
      'Organizes breakfast, lunch, and tea/snack distribution for guests, judges, participating teams, and volunteers—keeping counters stocked and queues moving cleanly.',
    icon: 'Utensils',
    categories: ['Hospitality & Logistics'],
    responsibilities: [
      'Track meal headcounts, coupons, and serving timings across event days.',
      'Coordinate refreshment service for jury rooms and VIP lounges.',
      'Keep food counters orderly and well-stocked during peak break hours.',
    ],
    skills: ['Catering coordination', 'Headcount tracking', 'Operations', 'Teamwork'],
    status: 'open',
    featured: false,
  },
  {
    id: 'reception-hospitality',
    name: 'Reception & Hospitality',
    shortDescription:
      'Welcomes guests, judges, and visiting teams at campus entry points and help desks.',
    description:
      'Acts as the first point of contact on campus—greeting invited dignitaries and visiting students, helping them find registration or exhibition halls, and coordinating guest badges.',
    icon: 'Handshake',
    categories: ['Hospitality & Logistics', 'Event & Stage'],
    responsibilities: [
      'Manage main reception desks and welcome visiting guests and participants.',
      'Direct teams to registration counters, project halls, and main stages.',
      'Coordinate welcome kits and handoffs with Accommodation and Transport teams.',
    ],
    skills: ['Communication', 'Front-desk support', 'Etiquette', 'Multitasking'],
    status: 'open',
    featured: true,
  },
  {
    id: 'compering',
    name: 'Compering',
    shortDescription:
      'Hosts formal ceremonies, announcements, and transitions across main stage events.',
    description:
      'Writes stage scripts and hosts the inauguration, guest sessions, and valedictory ceremony—keeping audiences informed and transitions crisp throughout the schedule.',
    icon: 'Mic',
    categories: ['Event & Stage', 'Creative & Media'],
    responsibilities: [
      'Prepare speaker introductions, ceremony scripts, and schedule announcements.',
      'Host main-stage sessions cleanly and keep timings on track.',
      'Coordinate stage cues closely with Stage Decoration and Sound teams.',
    ],
    skills: ['Public speaking', 'Stage presence', 'Script writing', 'Composure'],
    status: 'open',
    featured: false,
  },
  {
    id: 'registration',
    name: 'Registration',
    shortDescription:
      'Runs participant check-ins, ID verification, and kit handover at registration desks.',
    description:
      'Handles on-spot check-in and team verification for 300+ participating teams—checking IDs, handing out participant badges and kits, and keeping final attendance sheets accurate.',
    icon: 'ClipboardList',
    categories: ['Administration & Coordination', 'Event & Stage'],
    responsibilities: [
      'Verify participant IDs and team registrations at morning check-in desks.',
      'Hand out team badges, stall numbers, and participant kits.',
      'Share confirmed attendance rosters with Evaluation and Certification teams.',
    ],
    skills: ['Desk management', 'Data checking', 'Fast check-in', 'Communication'],
    status: 'open',
    featured: false,
  },
  {
    id: 'pavilion-stage-sound',
    name: 'Pavilion Stage & Sound',
    shortDescription:
      'Manages sound systems, microphones, projectors, and AV setups across stage venues.',
    description:
      'Handles mic checks, audio levels, slide decks, and stage lighting at pavilion venues—ensuring speakers, hosts, and presenters have reliable sound and display feeds.',
    icon: 'AudioLines',
    categories: ['Event & Stage', 'Technical & Digital'],
    responsibilities: [
      'Set up and test microphones, speakers, and projectors before each session.',
      'Switch presentation slides and handle audio cues during programmes.',
      'Troubleshoot any on-stage AV or cable issues quickly.',
    ],
    skills: ['Audio systems', 'AV setup', 'Troubleshooting', 'Cue timing'],
    status: 'open',
    featured: false,
  },
  {
    id: 'venue-coordination',
    name: 'Venue Coordination',
    shortDescription:
      'Sets up exhibition spaces, stall layouts, power extensions, and campus signage.',
    description:
      'Maps out where every project booth, poster board, and session sits across campus—arranging tables, chairs, power strips, and directional signs before teams arrive.',
    icon: 'MapPin',
    categories: ['Hospitality & Logistics', 'Event & Stage'],
    responsibilities: [
      'Plan booth numbering, floor maps, and directional signage across blocks.',
      'Arrange tables, display boards, and power extensions in exhibition halls.',
      'Check venue readiness early and handle space needs during the event.',
    ],
    skills: ['Floor planning', 'Field logistics', 'Setup work', 'Problem solving'],
    status: 'open',
    featured: true,
  },
  {
    id: 'documentation',
    name: 'Documentation',
    shortDescription:
      'Compiles event reports, attendance records, winner logs, and official archives.',
    description:
      'Gathers verified participant counts, session notes, winner lists, and selected photos across committees to put together the clean post-event archive and summary report.',
    icon: 'Files',
    categories: ['Administration & Coordination'],
    responsibilities: [
      'Collect attendance figures, event summaries, and winner records from leads.',
      'Organize shared folders for official schedules, lists, and media archives.',
      'Draft the final post-event report for college records.',
    ],
    skills: ['Report writing', 'File organization', 'Data collation', 'Accuracy'],
    status: 'open',
    featured: false,
  },
  {
    id: 'certification',
    name: 'Certification',
    shortDescription:
      'Prepares, verifies, and distributes participation and merit certificates.',
    description:
      'Cross-checks participant, winner, and volunteer name lists from Registration and Evaluation teams, prepares certificates without spelling errors, and manages distribution counters.',
    icon: 'BadgeCheck',
    categories: ['Administration & Coordination'],
    responsibilities: [
      'Verify participant and winner spellings against registration records.',
      'Coordinate certificate layout, printing or digital issue, and signing.',
      'Run certificate distribution counters and track pending collections.',
    ],
    skills: ['Data verification', 'Spreadsheets', 'Detail checking', 'Organization'],
    status: 'closed',
    featured: false,
  },
  {
    id: 'school-poster-project',
    name: 'School Poster & Project',
    shortDescription:
      'Coordinates school-level poster competitions and visiting school student teams.',
    description:
      'Looks after visiting school students and accompanying teachers—handling their check-in, setting up poster boards and demo tables, and guiding them through the campus schedule.',
    icon: 'School',
    categories: ['Technical & Digital', 'Event & Stage'],
    responsibilities: [
      'Set up display boards and demo tables for school poster and project entries.',
      'Help visiting school students and teachers with check-in and directions.',
      'Coordinate judging rounds and certificate handover for school tracks.',
    ],
    skills: ['Student mentoring', 'Track setup', 'Clear communication', 'Patience'],
    status: 'open',
    featured: false,
  },
  {
    id: 'student-volunteers',
    name: 'Student Volunteers',
    shortDescription:
      'Organizes volunteer shifts, hall support, and on-ground assistance across campus.',
    description:
      'Coordinates volunteer rosters across exhibition blocks, help desks, and stages—making sure every area has enough hands during busy check-in and judging windows.',
    icon: 'Users',
    categories: ['Event & Stage', 'Administration & Coordination'],
    responsibilities: [
      'Assign shift timings and zone duties for event-day volunteers.',
      'Brief volunteers on venue layouts, schedules, and coordinator contacts.',
      'Step in quickly wherever extra on-ground support is needed.',
    ],
    skills: ['Roster planning', 'Team coordination', 'Reliability', 'Campus knowledge'],
    status: 'open',
    featured: false,
  },
  {
    id: 'internal-project-exhibition',
    name: 'Internal Project Exhibition',
    shortDescription:
      'Coordinates internal Saintgits student project stalls and demo schedules.',
    description:
      'Organizes the internal engineering exhibition for Saintgits students—coordinating stall assignments across departments, setup rules, and demo readiness alongside the main fest.',
    icon: 'Presentation',
    categories: ['Technical & Digital', 'Event & Stage'],
    responsibilities: [
      'Coordinate stall lists and department participation for internal teams.',
      'Check space, table, and power readiness inside internal project zones.',
      'Align internal demo timings with Technical Evaluation and Venue teams.',
    ],
    skills: ['Department liaison', 'Exhibition prep', 'Scheduling', 'Coordination'],
    status: 'open',
    featured: false,
  },
];

export const getCommitteeById = (id) => COMMITTEES.find((committee) => committee.id === id) || null;
