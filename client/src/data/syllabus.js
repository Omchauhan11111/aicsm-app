// Subjects of each course, from the old course pages. Old version numbers (Windows XP, DOS 7.0) are left out,
// and "VAT, Service Tax" is written as "Tax entries". The client must send the current syllabus.
// Key: course code and course name. A course without a code uses its duration in months instead.
const office = 'MS Office: Word, Excel, Access, Outlook and PowerPoint';
const system = 'Operating system: DOS and Windows';
const accounts = ['Introduction to accounting', 'Introduction to inventory'];
const dtp = 'DTP: PageMaker, Photoshop and CorelDRAW';

const syllabus = {
  '0091 Certificate in Microsoft Office': ['Computer concepts and fundamentals', system, office, 'Internet technology', 'Multimedia'],
  '0093 Certificate in DTP': ['Adobe PageMaker', 'CorelDRAW', 'Adobe Photoshop', 'WordArt', 'Clip Art Gallery', 'Instant Artist', 'Printing'],
  '0094 Certificate in Tally 9.0': [...accounts, 'Budgets and interest calculation', 'Godowns and price lists', 'Cost categories and cost centres', 'Currency master and reorder level', 'Export and import', 'Tax entries and TDS', 'Adjustment entries and final accounts'],
  '3 Advance CAD/CAM': ['Part programming', '2D designing', '3D modeling', 'Reverse engineering', '2D programming', '3D programming', 'Die designing', 'Electrode making', 'Surfacing', 'Weight and area calculation', 'CNC turning programming'],
  '2 3D Designing (CAD)': ['Part programming', '2D designing', '3D modeling', 'Reverse engineering', 'Die designing', 'Surfacing', 'Weight and area calculation'],
  '1 VMC Programming (CAM)': ['Part programming', '2D programming', '3D programming', 'Electrode making'],
  '1 CNC Turning Programming': ['Part programming', '2D designing', '3D modeling of turning parts'],
  '1 VMC Operating': ['Job mounting', 'Dialing', 'Tool offset', 'Feed and RPM', 'Tooling'],
  '1 CNC Operating': ['Job setting', 'Dialing', 'Tool setting', 'Feed and RPM', 'Tooling'],

  '0010 Diploma in Computer Office Expert': ['Basic computer', 'Hardware', 'HTML, C and Java', 'Internet', 'PageMaker, CorelDRAW and Tally', 'Project work'],
  '0096 Diploma in Computer Professional Accountant': ['Computer concepts and fundamentals', system, office, 'Internet technology', ...accounts, 'Budgets and interest calculation', 'Godowns and price lists', 'Cost categories and cost centres', 'Currency master and reorder level', 'Export and import', 'Tax entries and TDS', 'Tally with GST', 'Adjustment entries and final accounts'],
  '0098 Diploma in DTP and Graphics Designing': ['Fundamentals of computer and information', 'Desktop publishing', 'Internet technology', 'MS Office'],
  '0099 Diploma in DTP & Tally': [dtp, ...accounts, 'Export and import', 'Tax entries and TDS', 'Adjustment entries and final accounts', 'Tally'],
  '0100 Diploma in Hardware Engineering': ['Introduction to computer, hardware and software', system, 'Details of PC hardware', 'Maintenance of peripherals', 'Installation of drivers', 'Assembling a PC', 'PC maintenance and troubleshooting'],
  '0101 Diploma in Office Automation and Management': ['Computer fundamentals', 'Operating system', 'MS Office', 'Internet and communication', 'Tally with GST'],
  '12 Diploma in Office Automation and Management': ['Computer fundamentals', 'Operating system', office, 'Internet technology', 'Tally', 'Front office training', dtp, 'Introduction to hardware', 'Back office training', 'Phone and fax handling', 'Maintaining office registers', 'Currency checking'],
  '0105 Diploma in Computer Office Management': [system, dtp, office, 'Internet technology', ...accounts, 'Tax entries and TDS', 'Adjustment entries and final accounts', 'Tally', 'C language'],
  '6 Diploma in Computer Application': ['Computer fundamentals', system, office, 'Internet technology', 'HTML', dtp],
  '0107 Diploma in Computer Application': ['Computer fundamentals', system, 'Number system', office, 'Internet technology', 'HTML', dtp, 'Programming in Visual Basic'],
  '0109 Diploma in Computer Teacher Training': ['Computer concepts and fundamentals', system, office, 'Internet technology', 'Tally', 'Web page designing with HTML', 'Programming in C', 'Programming in C++', 'Programming in Java', 'Programming in Visual Basic'],
  '0470 Diploma in Computer Teacher Training': ['Fundamentals of computer and information', 'HTML and internet', 'MS Office', 'Tally', 'C language', 'C++ language', 'Java', 'Visual Basic'],
  '0500 Diploma in Computer Teacher Training': ['Computer fundamentals and organization', 'Operating system concepts', 'Introduction to internet and browsers', 'Windows operating system', 'MS Word', 'MS Excel', 'MS PowerPoint', 'MS Access'],
  '0335 Diploma in Yoga': ['Yog Parichaya (introduction to yoga)', 'Anatomy', 'Teaching methodology', 'Traditional yoga', 'Practical yoga'],
  '12 Diploma in Library Science': ['Library, information and society', 'Information sources', 'Organization of information sources', 'Library and information services', 'Management of libraries', 'Information retrieval'],
  '0137 Diploma in Fine Arts / Drawing Design': ['Free hand drawing', 'Objects and nature study', 'Proportion, volume and visual perspective', 'Eye level and vanishing point', 'Horizontal, vertical, bold and rhythmic lines', 'Relationship between lines', 'Value and texture', 'Sketching from different angles', 'Indoor sketching', 'Pencil, charcoal and dry pastel'],
  '0138 Diploma in Business': ['Production or operation management', 'Organizational behaviour', 'Financial management', 'Management accounting', 'Human resource management', 'Managerial economics', 'Marketing management', 'Business law'],
  '0139 Diploma in Housekeeping': ['Housekeeping operation', 'Interior decoration', 'Hotel maintenance', 'Hygiene and sanitation', 'Business communication'],
  '0140 Diploma in Laundry': ['Introduction to the hotel industry and laundry supervision', 'Cost control for the laundry department', 'Health and safety standards', 'Confidentiality and guest privacy', 'Communication and service standards', 'Resolving guest issues', 'Supervising laundry activities', 'Managing inventory', 'Managing laundry staff'],
  '0136 Diploma in Business Management': {
    'First year': ['Banking and finance', 'Insurance and capital market', 'Manual accounting', 'Fundamentals of computer and technology'],
    'Second year': ['Taxation', 'MS Office and internet', 'Professional manual accounting', 'Business management'],
  },
  '0139 Diploma in Retail Management': {
    'Semester 1': ['Management theory and practice', 'Information systems for managers', 'Corporate social responsibility', 'Business economics', 'Organization behaviour', 'Business communication'],
    'Semester 2': ['Business statistics', 'Financial accounting and analysis', 'Essentials of HRM', 'Strategic management', 'Marketing management'],
    'Semester 3': ['Cost and management accounting', 'Consumer behaviour', 'Sales management', 'Introduction to retail', 'Merchandising management', 'Retail store design and location'],
    'Semester 4': ['Global retailing', 'Business ethics', 'International logistics and supply chain management', 'Retail store operation and inventory management', 'Marketing research', 'Project'],
  },

  '0110 Post Graduate Diploma in Computer Application': {
    'Semester 1': ['Computer concepts and fundamentals', system, office, 'Internet technology', 'DTP graphics with Visual Basic'],
    'Semester 2': ['Programming in C', 'Programming in C++', 'Structured analysis and design', 'Project in C or C++'],
  },

  '0108 Advance Diploma in Computer Application': {
    'Semester 1': ['Operating system: Windows', office, 'Internet technology', dtp, 'HTML', 'Scanning and printing'],
    'Semester 2': ['Programming in Visual Basic', 'Programming in C++', 'Tally', 'Project in Visual Basic or C++'],
  },
  '0111 Advance Diploma in Hardware Engineering and Networking': {
    'Semester 1': ['Introduction to computer, hardware and software', system, 'Details of PC hardware', 'Maintenance of peripherals', 'Assembling a PC', 'Installation of drivers', 'PC maintenance and troubleshooting'],
    'Semester 2': ['Introduction to networks', 'Windows networking', 'Setting up a LAN', 'Internet technology', 'Programming in C'],
  },
  '0113 Advance Diploma in Software Engineering': {
    'Semester 1': ['Operating system: Windows', office, 'Internet technology', 'Programming in C'],
    'Semester 2': ['Software development and management', 'Object oriented programming in C++', 'Programming in Java'],
    'Semester 3': ['HTML', 'Web page designing', 'FrontPage', 'Programming in Visual Basic', 'Database management system'],
  },
  '083 Advance Diploma in Software Development': ['Operating system: Windows', office, 'Internet technology', 'Programming in C++', 'Programming in Visual Basic', 'JavaScript', 'HTML', 'Project in C++'],
  '081 Advance Diploma in Finance & Accounts': {
    'Semester 1': ['Operating system: Windows', office, 'Internet technology', 'Basic concepts of accounts', 'Journal entries', 'Depreciation', 'Financial and company statements', 'Tally'],
    'Semester 2': ['Direct and indirect tax', 'Loans, credit cards and debit cards', 'Net banking', 'Insurance', 'Mutual funds and commodities', 'Portfolio management'],
  },
};

// Returns the subjects as [{ title, topics }], or null when the old website gives no syllabus.
export function syllabusFor({ code, months, name }) {
  const found = syllabus[`${code ?? months} ${name}`];
  if (!found) return null;
  return Array.isArray(found) ? [{ topics: found }] : Object.entries(found).map(([title, topics]) => ({ title, topics }));
}
