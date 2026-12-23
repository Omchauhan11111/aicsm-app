export const address = '96, II Floor, Kalawati Paliwal Market, Gumanpura, Kota, Rajasthan 324007';

export const phones = [
  { label: '0744-2392007', number: '07442392007' },
  { label: '96675-55300', number: '+919667555300' },
  { label: '96675-35700', number: '+919667535700' },
  { label: '96672-22800', number: '+919667222800' },
  { label: '96672-22700', number: '+919667222700' },
];

export const emails = ['rjits@aicsm.com', 'director@aicsm.com'];

// The place number of AICSM on Google Maps.
const place = '5904430900171152548';
export const mapEmbed = `https://www.google.com/maps?cid=${place}&output=embed`;
export const mapLink = `https://www.google.com/maps?cid=${place}`;

const required = true;

export const states = [
  'Andaman and Nicobar Islands', 'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chandigarh', 'Chhattisgarh',
  'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jammu and Kashmir',
  'Jharkhand', 'Karnataka', 'Kerala', 'Ladakh', 'Lakshadweep', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya',
  'Mizoram', 'Nagaland', 'Odisha', 'Puducherry', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
];

export const studentFields = [
  { name: 'studentName', label: 'Your Name', required, placeholder: 'Enter your name', maxLength: 100, autoComplete: 'name' },
  { name: 'mobileNo', label: 'Mobile Number', type: 'tel', required, placeholder: 'Enter 10-digit mobile number', inputMode: 'numeric', maxLength: 10, pattern: '[6-9][0-9]{9}', hint: 'Enter a valid 10-digit mobile number', autoComplete: 'tel-national' },
  { name: 'emailId', label: 'Email ID', type: 'email', placeholder: 'Enter email address (optional)', maxLength: 150, autoComplete: 'email' },
  { name: 'course', label: 'Course', placeholder: 'Which course do you want to join? (optional)', maxLength: 150 },
  { name: 'state', label: 'State', required, options: states, placeholder: 'Select state', autoComplete: 'address-level1' },
  { name: 'district', label: 'District', required, placeholder: 'Enter district', maxLength: 60 },
  { name: 'city', label: 'City', placeholder: 'Enter city', maxLength: 60, autoComplete: 'address-level2' },
  { name: 'address', label: 'Address', placeholder: 'Enter address', maxLength: 300, autoComplete: 'street-address' },
  { name: 'message', label: 'Your Query', multiline: true, placeholder: 'Write your question, if any', maxLength: 1000 },
];
