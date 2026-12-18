const FORMULA_PREFIX = /^[=+\-@\t\r]/;

function sanitizeCsvCell(value) {
  const stringValue = value == null ? '' : String(value);
  const safeValue = FORMULA_PREFIX.test(stringValue)
    ? `'${stringValue}`
    : stringValue;
  return `"${safeValue.replace(/"/g, '""')}"`;
}

/**
 * Downloads an array of applications as a spreadsheet-safe UTF-8 CSV file.
 */
export function downloadApplicationsCsv({
  applications,
  committeeNameById = {},
  filename = 'srishti-2027-registrations.csv',
}) {
  const headers = [
    'Reference ID',
    'Full Name',
    'Committee',
    'Department',
    'Semester',
    'Phone Number',
    'Email',
    'Previous Experience',
    'Experience Details',
    'Review Status',
    'Submitted At',
  ];

  const rows = applications.map((app) => [
    app.referenceId,
    app.fullName,
    committeeNameById[app.committeeId] || app.committeeId,
    app.department,
    `Semester ${app.semester}`,
    app.phoneNumber,
    app.email,
    app.previousExperience ? 'Yes' : 'No',
    app.experienceDescription || '',
    app.reviewStatus || 'pending',
    app.submittedAt ? new Date(app.submittedAt).toISOString() : '',
  ]);

  const csvContent = [
    headers.map(sanitizeCsvCell).join(','),
    ...rows.map((row) => row.map(sanitizeCsvCell).join(',')),
  ].join('\r\n');

  const blob = new Blob([`\uFEFF${csvContent}`], {
    type: 'text/csv;charset=utf-8;',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
