export const CHATBOT_COURSES = [
  {
    id: 'commerce',
    name: '11th & 12th Commerce',
    shortName: '11th–12th Commerce',
    subtitle: 'Maharashtra State Board, CBSE, ICSE/ISC',
    badge: 'Foundation',
    route: '/11th-12th-commerce',
    contactCourseValue: 'Commerce 11th',
    domains: ['commerce', 'school', 'board', 'accounting', 'foundation'],
    shortDescription:
      'Strong academic foundations in core commerce subjects for 11th and 12th Standard students, pairing board excellence with preparation for professional courses like CA, CFA, and ACCA.',
    hasLevels: true,
    levels: ['11th Standard (FYJC)', '12th Standard (SYJC)'],
    levelDetails: {
      '11th Standard (FYJC)':
        'Builds core conceptual foundations in accounting and business subjects from day one (2026–27 academic track).',
      '12th Standard (SYJC)':
        'Focuses on board exam excellence with structured revision, full-syllabus mock papers, and orientation toward CA, CFA, or ACCA.',
    },
    eligibility:
      'Designed for students entering 11th or 12th Standard Commerce (Maharashtra State Board, CBSE, or ICSE/ISC) who want structured guidance from day one.',
    duration:
      'Two academic years (Standard XI and Standard XII), with board-aligned term assessments and revision cycles.',
    feesPubliclyListed: false,
    fees: 'Fee details are not listed publicly on the website because fees vary by standard (11th / 12th) and batch schedule. Our admissions counsellors can share the exact fee structure on enquiry.',
    learningFormat:
      'In-person classroom coaching in small batches at our Borivali and Andheri East centres, supported by comprehensive study material, practice question banks, regular doubt-solving sessions, and recorded revision lectures.',
    highlights: [
      'Board-aligned preparation (State Board, CBSE, ICSE/ISC)',
      'Strong accounting and business foundation',
      'Small batch sizes with individual doubt-solving',
      'Seamless progression planning into CA, CFA, or ACCA',
    ],
    aliases: [
      'commerce',
      '11th',
      '12th',
      '11th 12th',
      '11th and 12th',
      '11th commerce',
      '12th commerce',
      'fyjc',
      'syjc',
      'std 11',
      'std 12',
      'standard 11',
      'standard 12',
      'board exam',
      'hsc',
    ],
    fuzzyTargets: ['commerce', 'standard', 'foundation'],
  },
  {
    id: 'ca',
    name: 'Chartered Accountancy (CA)',
    shortName: 'CA',
    subtitle: 'By ICAI – Foundation, Intermediate & Final',
    badge: 'Popular',
    route: '/ca',
    contactCourseValue: 'CA Foundation',
    domains: ['accounting', 'audit', 'tax', 'taxation', 'commerce', 'finance', 'law'],
    shortDescription:
      'Comprehensive CA coaching from Foundation to Final with subject-specialist faculty, conceptual depth, subject coordination, and disciplined exam-writing practice.',
    hasLevels: true,
    levels: ['CA Foundation', 'CA Intermediate', 'CA Final'],
    levelDetails: {
      'CA Foundation':
        'Entry tier after Standard XII (requires ICAI registration at least 4 months in advance). Covers Accounting, Business Laws, Quantitative Aptitude, and Business Economics.',
      'CA Intermediate':
        'Second tier (requires ICAI registration at least 8 months in advance) spanning Group I and Group II accounting, law, taxation, costing, audit, and financial management.',
      'CA Final':
        'Final tier taken after 6 months of completing 2 years of Practical Training (Articleship), 4 SPOM modules, and Advanced ICITSS.',
    },
    eligibility:
      'CA Foundation requires passing/appearing for Standard XII and registering with ICAI (at least 4 months before the exam). CA Intermediate follows Foundation (or eligible Direct Entry graduation), and CA Final follows Intermediate plus practical training, SPOM, and ICITSS as per ICAI regulations.',
    duration:
      'Full CA pathway typically spans ~4.5–5 years (Foundation → Intermediate → 2 Years Articleship → Final per ICAI timeline). Coaching batch duration depends on the tier and target exam attempt.',
    feesPubliclyListed: false,
    fees: 'Course fee details are not published online as fees vary by tier (Foundation, Intermediate Group I/II, or Final) and batch type. Contact our Borivali or Andheri East desk for current batch fees.',
    learningFormat:
      'Offline classroom sessions at Borivali & Andheri East led by practising CA/CS specialists, backed by ICAI-aligned study material, answer-writing practice, mock tests, doubt-solving sessions, and recorded revision support.',
    highlights: [
      'Specialised CA/CS faculty for individual subjects',
      'Structured answer-writing & subject coordination',
      'Disciplined revision schedules & regular mock practice',
      'Coverage across Foundation, Intermediate & Final',
    ],
    aliases: [
      'ca',
      'chartered accountancy',
      'chartered accountant',
      'icai',
      'ca foundation',
      'ca inter',
      'ca intermediate',
      'ca final',
      'articleship',
    ],
    fuzzyTargets: ['chartered', 'accountancy', 'accountant', 'foundation', 'intermediate'],
  },
  {
    id: 'cfa',
    name: 'Chartered Financial Analyst (CFA)',
    shortName: 'CFA',
    subtitle: 'By CFA Institute – Levels 1, 2 & 3',
    badge: 'Finance',
    route: '/cfa',
    contactCourseValue: 'CFA Level 1',
    domains: ['finance', 'investment', 'equity', 'portfolio', 'valuation', 'wealth'],
    shortDescription:
      'Structured training for CFA Levels 1, 2, and 3 covering financial statement analysis, quantitative methods, equity and fixed income valuation, and portfolio management.',
    hasLevels: true,
    levels: ['CFA Level 1', 'CFA Level 2', 'CFA Level 3'],
    levelDetails: {
      'CFA Level 1':
        'Foundational investment tools across 10 topic areas (roughly 300 hours of study recommended). Undergraduates within 23 months of graduation can sit Level 1.',
      'CFA Level 2':
        'Item-set case-based valuation focus (eligible when within 11 months of graduation and after passing Level 1).',
      'CFA Level 3':
        'Portfolio management and wealth planning focus; charter requires passing all 3 levels plus 4,000 hours across 36 months of qualifying work experience.',
    },
    eligibility:
      'Per the CFA Institute pathway, candidates can register for Level 1 if they are an undergraduate within 23 months of graduation (or hold a bachelor’s degree / qualifying work experience). Confirm exact current rules on the CFA Institute website.',
    duration:
      'CFA Institute suggests roughly 300 hours of study per level (approx. 6 months focused preparation per level). Completing all 3 levels plus 36 months / 4,000 hours of work experience typically spans 3–4 years.',
    feesPubliclyListed: false,
    fees: 'EdgeX CFA coaching fees are not publicly listed online (and CFA Institute’s exam registration fees are paid separately to CFA Institute). Enquire with us for current Level 1, 2, and 3 coaching batch fees.',
    learningFormat:
      'Classroom sessions in Mumbai (Borivali & Andheri East) with small batches, question bank practice, mock exam analysis, doubt-solving sessions, and LMS/recorded revision lectures suitable for both freshers and working professionals.',
    highlights: [
      'Training for CFA Levels 1, 2, and 3',
      'Financial statement analysis, valuation & portfolio management',
      '6-month structured study roadmap & timed mock analysis',
      'Weekend-friendly structure for college & working students',
    ],
    aliases: [
      'cfa',
      'chartered financial analyst',
      'cfa level 1',
      'cfa level 2',
      'cfa level 3',
      'cfa l1',
      'cfa l2',
      'cfa l3',
      'cfa institute',
      'investment banking',
      'portfolio management',
    ],
    fuzzyTargets: ['analyst', 'investment', 'portfolio', 'valuation'],
  },
  {
    id: 'acca',
    name: 'ACCA (Association of Chartered Certified Accountants)',
    shortName: 'ACCA',
    subtitle: 'Global Accounting Qualification – 13 Papers',
    badge: 'Global',
    route: '/acca',
    contactCourseValue: 'ACCA',
    domains: ['accounting', 'global', 'audit', 'finance', 'ifrs', 'commerce'],
    shortDescription:
      'Paper-by-paper ACCA preparation across Applied Knowledge, Applied Skills, and Strategic Professional levels with exemption guidance and practice question banks.',
    hasLevels: true,
    levels: ['Applied Knowledge', 'Applied Skills', 'Strategic Professional'],
    levelDetails: {
      'Applied Knowledge':
        'On-demand computer-based exams (CBE) establishing core accounting and business principles.',
      'Applied Skills':
        'Quarterly exam sessions developing technical proficiency across corporate reporting, audit, taxation, and financial management.',
      'Strategic Professional':
        'Quarterly advanced strategic papers alongside the Ethics & Professional Skills Module (EPSM) and 3 years of Practical Experience Requirement (PER).',
    },
    eligibility:
      'Students can register with ACCA after Standard XII (with qualifying Commerce/English & Maths marks) or enter via B.Com / CA routes with eligible paper exemptions. EdgeX provides pathway & exemption counselling before enrolment.',
    duration:
      'Typically 2.5–3.5 years depending on exemptions claimed and quarterly exam pace; full membership also requires 3 years of relevant Practical Experience (PER).',
    feesPubliclyListed: false,
    fees: 'EdgeX coaching fees per paper/level are not listed publicly online (and ACCA UK registration/exam fees are separate). Speak with our counsellors for paper-wise coaching fee details and exemption mapping.',
    learningFormat:
      'Small-batch classroom coaching at Borivali & Andheri East with exemption assessment, paper-wise practice question banks, CBE exam orientation, doubt solving, and digital LMS/recorded revision lectures.',
    highlights: [
      'Complete 13-paper roadmap & exemption support',
      'Application-oriented CBE & quarterly exam prep',
      'Small batches with dedicated faculty mentorship',
      'Pre-admission pathway counselling for students & parents',
    ],
    aliases: [
      'acca',
      'chartered certified accountants',
      'applied knowledge',
      'applied skills',
      'strategic professional',
      'global accounting',
      'ifrs',
      'acca exemption',
      'acca exemptions',
    ],
    fuzzyTargets: ['certified', 'exemptions', 'exemption', 'strategic'],
  },
];

export const COURSE_BY_ID = CHATBOT_COURSES.reduce((acc, course) => {
  acc[course.id] = course;
  return acc;
}, {});

export function findCoursesByDomain(domainKeyword = '') {
  const key = domainKeyword.toLowerCase();
  return CHATBOT_COURSES.filter((c) => c.domains.includes(key));
}
