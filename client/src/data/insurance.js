import { links } from './links.js';

// Copied from the old Insurance page. The client must confirm that the policy is still active.
export const covers = [
  { icon: 'manage_accounts', amount: 'Rs. 2 lakh', who: 'Authorized Center Branch Managers' },
  { icon: 'badge', amount: 'Rs. 3 lakh', who: 'All officers of All India Computer Saksharta Mission' },
];

// Amounts in the last two rows are written exactly as on the old website. Client must confirm them.
export const compensation = [
  ['Death due to accident', 'Rs. 2 lakh'],
  [
    'Loss of both eyes, both hands, both legs, or one eye and one hand or leg, or total disablement of one leg and one hand, due to accident',
    'Rs. 2 lakh',
  ],
  ['Loss of one eye, one hand or one leg due to accident', 'Rs. 1 and 2 lakh'],
  ['Total permanent disablement due to accident', 'Rs. 1 and 2 lakh'],
];

export const claimSteps = [
  { title: 'Inform the policy office', text: 'Inform the policy issuing office immediately, and in any case within 15 days of the accident. The insured must also be informed.' },
  { title: 'Submit the claim form', text: 'Submit the claim form, completed in all respects. The policy issuing office gives the blank form as soon as it is informed.' },
  { title: 'Give the documents', text: 'Provide all the documents listed below that apply to your claim.' },
];

export const claimDocuments = [
  'All medical prescriptions, reports, bills and cash memos',
  'FIR',
  'Death certificate',
  'Panchnama',
  'Identity card',
  'Any other document that supports the claim or the accident',
];

export const insuranceFaqs = [
  {
    question: 'Who gets the AICSM accident insurance?',
    answer: 'AICSM gives free Janta Personal Accident insurance worth Rs. 2 lakh to Authorized Center Branch Managers and worth Rs. 3 lakh to all AICSM officers.',
  },
  {
    question: 'Which company gives the insurance?',
    answer: 'The policy is with The Oriental Insurance Company Limited. The benefits, terms, conditions, exceptions and limitations follow the standard Janta Personal Accident Insurance Policy.',
  },
  {
    question: 'How soon must I report an accident?',
    answer: 'Inform the policy issuing office immediately, and in any case within 15 days of the date of the accident. The insured must also be informed.',
  },
  {
    question: 'Which documents are needed for a claim?',
    answer: 'You need the completed claim form, all medical prescriptions, reports, bills and cash memos, the FIR, death certificate, panchnama and identity card, and any other document that supports the claim.',
  },
  {
    question: 'How can I confirm my insurance cover?',
    answer: 'Call the head office on 0744-2392007 and ask for your policy number and its last date. Keep these details with you, because you need them to make a claim.',
    link: { label: 'Contact the head office', to: links.contact },
  },
];
