export const steps = [
  'Apply with premises and hardware details',
  'Interview with the Director, and a center visit if needed',
  'Approval after a study of local market potential',
];

export const eligibility = [
  'Business owners or professionals',
  'Willing to invest in infrastructure and staff',
  'Committed to quality training',
  'Agree to AICSM terms and procedures',
];

export const infrastructure = {
  columns: ['Location Category', 'Area', 'Classrooms', 'Seats per Classroom', 'Computers', 'Lab'],
  rows: [
    ['Metro City', '1200 sq ft', '2', '20', '10', '1'],
    ['Non-Metro City', '800-1200 sq ft', '2', '20', '8', '1'],
    ['Tehsil', '600-800 sq ft', '2', '15', '6', '1'],
    ['Village', '400-600 sq ft', '2', '15', '5', '1'],
  ],
};

export const hardware = [
  { icon: 'dns', title: 'Server node', text: 'One node, connected as per the AICSM site specification' },
  { icon: 'wifi', title: 'Internet', text: 'Internet-compatible hardware' },
  { icon: 'print', title: 'Printer', text: 'Dot matrix or inkjet' },
  { icon: 'battery_charging_full', title: 'Power backup', text: '500 VA UPS or generator' },
  { icon: 'ac_unit', title: 'Air conditioner', text: 'For the center' },
];

export const team = [
  { icon: 'manage_accounts', title: 'Manager' },
  { icon: 'school', title: 'Faculty' },
  { icon: 'support_agent', title: 'Counselor / Receptionist' },
  { icon: 'campaign', title: 'Marketing Executive' },
  { icon: 'work', title: 'Office Assistant' },
];

const required = true;

export const enquiryFields = [
  {
    name: 'organizationType', label: 'Organization Type', required,
    placeholder: 'Select organization type',
    options: ['Proprietorship', 'Partnership', 'Society', 'Trust', 'Company', 'Other'],
  },
  { name: 'centerName', label: 'Center Name', required, placeholder: 'Enter proposed center name', maxLength: 150 },
  { name: 'directorName', label: 'Center Head/Director Name', required, placeholder: 'Enter head or director name', maxLength: 100, autoComplete: 'name' },
  { name: 'mobileNo', label: 'Mobile No.', type: 'tel', required, placeholder: 'Enter 10-digit mobile number', inputMode: 'numeric', maxLength: 10, pattern: '[6-9][0-9]{9}', hint: 'Enter a valid 10-digit mobile number', autoComplete: 'tel-national' },
  { name: 'phoneNo', label: 'Phone No.', type: 'tel', placeholder: 'Enter landline number (optional)', maxLength: 15, pattern: '[0-9 +\\-]{6,15}', hint: 'Enter a valid phone number' },
  { name: 'emailId', label: 'Email ID', type: 'email', required, placeholder: 'Enter email address', maxLength: 150, autoComplete: 'email' },
  { name: 'spaceSqFt', label: 'Space (sq ft)', type: 'number', required, placeholder: 'Enter available area in sq ft', min: 1, max: 1000000 },
  { name: 'centerAddress', label: 'Center Address', required, placeholder: 'Enter full center address', maxLength: 300, autoComplete: 'street-address' },
  { name: 'state', label: 'State', required, placeholder: 'Enter state', maxLength: 60 },
  { name: 'district', label: 'District', required, placeholder: 'Enter district', maxLength: 60 },
  { name: 'tehsil', label: 'Tehsil', placeholder: 'Enter tehsil', maxLength: 60 },
  { name: 'pincode', label: 'Pincode', required, placeholder: 'Enter 6-digit pincode', inputMode: 'numeric', maxLength: 6, pattern: '[1-9][0-9]{5}', hint: 'Enter a valid 6-digit pincode', autoComplete: 'postal-code' },
  { name: 'currentStudents', label: 'Students in Current Session', type: 'number', placeholder: 'Enter current student count', min: 0, max: 100000 },
  { name: 'establishmentYear', label: 'Establishment Year', type: 'number', placeholder: 'Enter year (e.g. 2020)', min: 1900, max: 2099 },
];
