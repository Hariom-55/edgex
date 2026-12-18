export const CHATBOT_FAQS = [
  {
    id: 'faq-courses',
    category: 'courses',
    keywords: ['which courses', 'what courses', 'courses offered', 'programmes offered', 'programmes'],
    question: 'What courses does EdgeX Learning offer?',
    answer:
      'EdgeX Learning offers classroom coaching and structured mentorship for four core tracks: 11th & 12th Commerce (State Board, CBSE, ICSE/ISC), Chartered Accountancy (CA Foundation, Intermediate & Final), Chartered Financial Analyst (CFA Levels 1, 2 & 3), and ACCA.',
    followUpActions: [
      { label: 'Explore Courses', action: 'explore_courses' },
      { label: 'Start Admission Enquiry', action: 'start_enquiry' },
    ],
  },
  {
    id: 'faq-eligibility',
    category: 'eligibility',
    keywords: ['eligibility', 'eligible', 'qualification required', 'after 10th', 'after 12th', 'graduation'],
    question: 'What is the general eligibility for EdgeX programmes?',
    answer:
      '• 11th–12th Commerce: After Standard X for 11th Std / continuing into 12th Std.\n• CA Foundation & ACCA: Possible directly after Standard XII (with exemption support in ACCA for graduates/CA students).\n• CFA Level 1: Open to undergraduates within 23 months of graduation or graduates.\nSince regulatory eligibility rules can update, our counsellors confirm your exact eligibility before enrolment.',
    followUpActions: [
      { label: 'Select a Course for Details', action: 'explore_courses' },
      { label: 'Talk to Counsellor', action: 'contact_info' },
    ],
  },
  {
    id: 'faq-fees',
    category: 'fees',
    keywords: ['fee', 'fees', 'cost', 'pricing', 'installment', 'installments', 'tuition'],
    question: 'What are the course fees and payment options?',
    answer:
      'Course fee figures are not publicly published on the website because fees vary depending on the programme, level (for example Foundation vs Inter, or paper-wise ACCA), and batch schedule. Also note that external body exam/registration fees (ICAI, CFA Institute, ACCA UK) are separate. You can submit an Admission Enquiry here or call our centres for exact fee details.',
    followUpActions: [
      { label: 'Request Fee Details (Enquire)', action: 'start_enquiry' },
      { label: 'View Contact Numbers', action: 'contact_info' },
    ],
  },
  {
    id: 'faq-duration',
    category: 'duration',
    keywords: ['duration', 'how long', 'time required', 'months', 'years', 'batch duration'],
    question: 'How long do the programmes take?',
    answer:
      'Duration varies by programme:\n• 11th & 12th Commerce: 2 academic years (Std XI & XII).\n• CA Pathway: Typically ~4.5–5 years overall including 2 years of practical training.\n• CFA: Roughly 300 hours (~6 months prep) per level across Levels 1–3.\n• ACCA: Typically ~2.5–3.5 years depending on exemptions and exam pace.\nSpecific coaching batch timelines vary by attempt.',
    followUpActions: [
      { label: 'Check Specific Course', action: 'explore_courses' },
      { label: 'Start Admission Enquiry', action: 'start_enquiry' },
    ],
  },
  {
    id: 'faq-admission',
    category: 'admission',
    keywords: ['admission', 'enrol', 'enroll', 'join', 'registration', 'apply', 'how to join'],
    question: 'How does the admission and enrolment process work?',
    answer:
      'To get started, share your details via an Admission Enquiry here (or on our Contact section) or visit our Borivali or Andheri East centre. Our academic counsellors will help map your eligibility, explain upcoming batch timings, confirm the exact fee & refund terms for that course, and assist with registration.',
    followUpActions: [
      { label: 'Start Guided Enquiry', action: 'start_enquiry' },
      { label: 'Centre Locations & Hours', action: 'location_info' },
    ],
  },
  {
    id: 'faq-format',
    category: 'format',
    keywords: ['online', 'offline', 'classroom', 'recorded', 'lms', 'hybrid', 'format', 'mode', 'live'],
    question: 'What is the learning format? Do you offer recorded lectures or LMS?',
    answer:
      'EdgeX Learning primarily delivers in-person, small-batch classroom coaching at our Borivali and Andheri East centres. Programmes are supported by comprehensive study materials, practice question banks, regular doubt-solving sessions, and digital LMS access with recorded revision lectures (availability and access duration depend on the specific course/batch).',
    followUpActions: [
      { label: 'Explore Courses', action: 'explore_courses' },
      { label: 'View Centres', action: 'location_info' },
    ],
  },
  {
    id: 'faq-facilities',
    category: 'facilities',
    keywords: ['batch size', 'small batch', 'faculty', 'mentorship', 'facilities', 'doubt solving', 'study material'],
    question: 'What makes EdgeX Learning different (batch sizes, faculty & facilities)?',
    answer:
      'Key highlights documented across EdgeX Learning include small batch sizes for personalised attention, experienced practising CA/CS and industry faculty (led by Founder CA/CS Nihal Bhatt), structured mentorship, practice question banks, regular doubt-solving sessions, downloadable resources, and accessible Borivali & Andheri East centres.',
    followUpActions: [
      { label: 'Explore Courses', action: 'explore_courses' },
      { label: 'Book Counselling / Enquire', action: 'start_enquiry' },
    ],
  },
  {
    id: 'faq-contact',
    category: 'contact',
    keywords: ['contact', 'phone', 'email', 'location', 'centre', 'borivali', 'kandivali', 'andheri', 'timings', 'hours'],
    question: 'Where are EdgeX centres located and how can I contact you?',
    answer:
      'We have Mumbai centres in Borivali, Kandivali, and Andheri East (open Mon – Sat, 9:00 AM – 7:00 PM):\n• Borivali Centre: 2nd Floor, Siddharth Arcade, Opp. Manubhai Jewellers, Borivali, Mumbai (+91 98200 88974)\n• Kandivali Centre: Office No 33, First Floor, 10th Central Mall, Kandivali, Mahavir Nagar, Kandivali, Mumbai, Maharashtra 400067 (+91 98200 88974)\n• Andheri East Centre: 401, 4th Floor, B Wing, Vertex Vikas, Andheri East, Mumbai 400069 (+91 85910 21923)\n• Email: edex@gmail.com',
    followUpActions: [
      { label: 'Start Admission Enquiry', action: 'start_enquiry' },
      { label: 'Main Menu', action: 'main_menu' },
    ],
  },
];
