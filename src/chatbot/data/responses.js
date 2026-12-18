import { CENTRES, QUICK_CONTACT } from '../../data/siteContent.js';

export const CHATBOT_CONFIG = {
  assistantName: 'EdgeX Assistant',
  assistantRole: 'Course & Admissions Guide',
  statusLabel: 'Online · Instant Replies',
  maxInputLength: 400,
  typingDelayMs: 360,
  welcomeMessage:
    "Hello! Welcome to EdgeX Learning. I'm your virtual assistant. How can I help you today?",
};

export const MAIN_MENU_QUICK_REPLIES = [
  { id: 'explore_courses', label: 'Explore Courses', action: 'explore_courses' },
  { id: 'course_info', label: 'Course Information', action: 'course_info' },
  { id: 'admission_enquiry', label: 'Admission Enquiry', action: 'start_enquiry' },
  { id: 'faqs', label: 'FAQs', action: 'show_faqs' },
  { id: 'contact_us', label: 'Contact Us', action: 'contact_info' },
];

export const COURSE_DETAIL_QUICK_REPLIES = [
  { id: 'eligibility', label: 'Eligibility', action: 'ask_eligibility' },
  { id: 'duration', label: 'Duration', action: 'ask_duration' },
  { id: 'fees', label: 'Fees Info', action: 'ask_fees' },
  { id: 'apply', label: 'How to Apply / Enquire', action: 'start_enquiry_course' },
  { id: 'change_course', label: 'Change Course', action: 'explore_courses' },
  { id: 'menu', label: 'Main Menu', action: 'main_menu' },
];

export function formatContactResponse() {
  const centreLines = CENTRES.map((c) => `• ${c.name}: ${c.address} (${c.phone})`).join('\n');
  return [
    'Here is how you can reach EdgeX Learning directly:',
    centreLines,
    `• Email: ${QUICK_CONTACT.email}`,
    `• Hours: ${QUICK_CONTACT.hours}`,
    '',
    'Would you like to submit an Admission Enquiry here so a counsellor can call you back?',
  ].join('\n');
}

export function formatLocationResponse() {
  const centreLines = CENTRES.map((c) => `• ${c.name}: ${c.address}\n  Phone: ${c.phone}`).join('\n');
  return [
    `EdgeX Learning conducts classroom batches at these Mumbai centres (${CENTRES.length} locations):`,
    centreLines,
    `• Visiting Hours: ${QUICK_CONTACT.hours}`,
  ].join('\n');
}
