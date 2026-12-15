const SHARED_AT_A_GLANCE = [
  'Experienced faculty',
  'Structured preparation',
  'Regular practice',
  'Doubt-solving support',
];

const SHARED_COURSE_INCLUDES = [
  { icon: 'fileText', label: 'Comprehensive Study Material' },
  { icon: 'layers', label: 'Practice Question Bank' },
  { icon: 'helpCircle', label: 'Regular Doubt Solving Sessions' },
  { icon: 'graduationCap', label: 'Professional Course Foundation' },
  { icon: 'download', label: 'Downloadable Resources' },
  { icon: 'video', label: 'Detailed Revision Lectures' },
];

export const COURSE_PAGES = {
  '/11th-12th-commerce': {
    id: 'commerce',
    route: '/11th-12th-commerce',
    badge: 'Foundation Programme',
    contactCourseValue: 'Commerce 11th',
    hero: {
      titleLine1: 'Commerce Classes in Mumbai',
      titleHighlight: 'for 11th & 12th Students',
      lead: 'Build the right foundation from day one.',
      subtitle:
        'These two years shape board performance, study habits and future professional choices.',
    },
    atAGlance: SHARED_AT_A_GLANCE,
    programme: {
      eyebrow: 'The Programme',
      heading: 'Clarity before confidence.',
      description:
        'The concepts and habits developed in 11th directly influence what follows. EdgeX Learning helps students begin correctly, stay consistent and understand where commerce can take them.',
    },
    timeline: {
      title: '11th & 12th - Commerce',
      subtitle: 'Maharashtra State Board, CBSE, ICSE/ISC',
      milestones: [
        {
          period: '2026-27',
          title: 'Standard XI',
          type: 'primary',
          notes: ['Build conceptual foundation in core commerce subjects'],
        },
        {
          period: 'Feb/March 2027',
          title: 'Appear for Standard XI Exam',
          type: 'branch',
          notes: ['Board-aligned preparation & term assessments'],
        },
        {
          period: '2027-28',
          title: 'Standard XII',
          type: 'primary',
          notes: ['Board excellence paired with professional orientation'],
        },
        {
          period: 'Feb/March 2028',
          title: 'Appear for Standard XII Exam',
          type: 'branch',
          notes: ['Structured revision & full-syllabus mock papers'],
        },
        {
          period: '2028',
          title: 'Enroll for Professional Courses at EdgeX',
          type: 'milestone',
          notes: ['Seamless transition into CA, CFA, or ACCA'],
        },
      ],
    },
    highlightsHeading: 'Is this the right programme for you?',
    highlights: [
      'Students beginning commerce and wanting the right guidance from day one.',
      'Students considering CA, ACCA, finance or management.',
      'Learners who need a structured plan rather than irregular self-study.',
      'Parents seeking an experienced academic environment.',
    ],
    outcomesHeading: 'More than syllabus completion.',
    outcomes: [
      'Accounting foundation',
      'Business understanding',
      'Exam readiness',
      'Future direction',
    ],
    includes: SHARED_COURSE_INCLUDES,
    quickLinks: [
      { label: 'Course Timeline', href: '#course-timeline' },
      { label: '11th Std Course Overview', href: '#course-overview' },
      { label: '12th Std Course Overview', href: '#course-overview' },
    ],
  },

  '/ca': {
    id: 'ca',
    route: '/ca',
    badge: 'Professional Qualification',
    contactCourseValue: 'CA Foundation',
    hero: {
      titleLine1: 'CA Classes in Mumbai:',
      titleHighlight: 'Foundation to Final, All in One Place',
      lead: 'Prepare for CA with a clearer plan.',
      subtitle:
        'Specialist faculty, conceptual depth and structured examination preparation across the CA journey.',
    },
    atAGlance: SHARED_AT_A_GLANCE,
    programme: {
      eyebrow: 'The Programme',
      heading: 'Clarity before confidence.',
      description:
        'CA preparation requires more than attending lectures. Students must understand complex ideas, coordinate subjects, practise consistently and revise with purpose. EdgeX Learning brings these parts together.',
    },
    timeline: {
      title: 'Chartered Accountancy',
      subtitle: 'By Institute of Chartered Accountants of India – ICAI',
      milestones: [
        {
          period: '2025-26',
          title: 'Standard XII',
          type: 'primary',
          notes: ['Register with ICAI'],
        },
        {
          period: '2026',
          title: 'CA Foundation',
          type: 'primary',
          notes: ['Register at least 4 months in advance'],
        },
        {
          period: 'Mar 2027',
          title: 'Graduation - Year 1',
          type: 'branch',
          notes: ['Parallel undergraduate progression'],
        },
        {
          period: '2027',
          title: 'CA Intermediate',
          type: 'primary',
          notes: ['Register at least 8 months in advance'],
        },
        {
          period: '2027-29',
          title: 'Practical Training',
          type: 'primary',
          notes: ['2 Years Articleship', 'Complete ICITSS before commencement'],
        },
        {
          period: 'Mar 2028',
          title: 'Graduation - Year 2',
          type: 'branch',
          notes: ['Ongoing articleship & degree track'],
        },
        {
          period: 'Mar 2029',
          title: 'Graduation - Year 3',
          type: 'branch',
          notes: ['Complete undergraduate graduation'],
        },
        {
          period: '2030',
          title: 'CA Final',
          type: 'primary',
          notes: [
            'After 6 months of completing practical training',
            'Complete 4 SPOM & Advanced ICITSS',
          ],
        },
        {
          period: '2030',
          title: 'Chartered Accountancy',
          type: 'milestone',
          notes: ['Clear both groups and register as an ICAI member'],
        },
      ],
    },
    highlightsHeading: 'Is this the right programme for you?',
    highlights: [
      'Students who want specialised faculty for individual subjects.',
      'Students who find application and answer-solving difficult.',
      'Learners struggling to plan multiple subjects together.',
      'Aspirants looking for disciplined revision and doubt resolution.',
    ],
    outcomesHeading: 'More than syllabus completion.',
    outcomes: [
      'Conceptual depth',
      'Answer strategy',
      'Subject coordination',
      'Professional thinking',
    ],
    includes: SHARED_COURSE_INCLUDES,
    quickLinks: [],
  },

  '/cfa': {
    id: 'cfa',
    route: '/cfa',
    badge: 'Global Finance Qualification',
    contactCourseValue: 'CFA Level 1',
    hero: {
      titleLine1: 'CFA Course in Mumbai:',
      titleHighlight: 'Prepare Smarter with EdgeX Learning',
      lead: 'Build a disciplined edge in global finance.',
      subtitle:
        'Structured training across CFA Levels 1, 2, and 3 covering financial analysis, asset valuation, and portfolio management.',
    },
    atAGlance: SHARED_AT_A_GLANCE,
    programme: {
      eyebrow: 'The Programme',
      heading: 'Clarity before confidence.',
      description:
        'Success in the CFA programme relies on deep conceptual fluency across quantitative methods, financial reporting, valuation, and portfolio strategy. EdgeX Learning helps candidates master every level with structured mentoring and rigorous practice.',
    },
    timeline: {
      title: 'CFA (Chartered Financial Analyst)',
      subtitle: 'By CFA Institute – Global Investment Qualification',
      milestones: [
        {
          period: '2025-26',
          title: 'Standard XII',
          type: 'primary',
          notes: ['Academic foundation before undergraduate entry'],
        },
        {
          period: 'March 2027',
          title: 'Graduation - Year 1',
          type: 'branch',
          notes: ['Begin undergraduate degree'],
        },
        {
          period: '2027',
          title: 'Register with CFA · Level 1',
          type: 'primary',
          notes: ['Eligible when graduating within 23 months'],
        },
        {
          period: 'Mar 2028',
          title: 'Graduation - Year 2',
          type: 'branch',
          notes: ['Continue quantitative & valuation prep'],
        },
        {
          period: '2028',
          title: 'CFA Level 2',
          type: 'primary',
          notes: ['Eligible when graduating within 11 months'],
        },
        {
          period: 'March 2029',
          title: 'Graduation - Year 3',
          type: 'branch',
          notes: ['Complete undergraduate graduation'],
        },
        {
          period: '2029',
          title: 'CFA Level 3',
          type: 'primary',
          notes: ['Portfolio management & wealth planning focus'],
        },
        {
          period: '2027-30',
          title: 'Work Experience',
          type: 'branch',
          notes: ['4,000 hours across 36 months of qualifying experience'],
        },
        {
          period: '2030',
          title: 'CFA Charterholder',
          type: 'milestone',
          notes: ['Clear all 3 Levels', 'Complete qualifying work experience'],
        },
      ],
    },
    highlightsHeading: "What You'll Learn",
    highlights: [
      'Master Financial Statement Analysis',
      'Understand Equity & Fixed Income',
      'Build Strong Investment Analysis Skills',
      'Learn Portfolio Management & Asset Allocation',
    ],
    outcomesHeading: 'Why CFA?',
    outcomes: [
      'Globally Recognised Finance Qualification',
      'Strong Investment Analysis Foundation',
      'Career Opportunities in Finance',
      'Develop Valuation & Analytical Skills',
      'Learn Portfolio Management',
      'Understand Risk & Returns',
      'Build Global Finance Career Skills',
      'Gateway to Investment Management',
    ],
    includes: SHARED_COURSE_INCLUDES,
    quickLinks: [
      { label: 'Course Timeline', href: '#course-timeline' },
      { label: 'Levels 1–3 Overview', href: '#course-overview' },
      { label: 'Why CFA?', href: '#course-outcomes' },
    ],
  },

  '/acca': {
    id: 'acca',
    route: '/acca',
    badge: 'Global Accounting Qualification',
    contactCourseValue: 'ACCA',
    hero: {
      titleLine1: 'ACCA Coaching in Mumbai',
      titleHighlight: 'for Every Paper and Level',
      lead: 'A global qualification. A clear local support system.',
      subtitle:
        'Understand the route before you commit, then prepare paper by paper with experienced guidance.',
    },
    atAGlance: SHARED_AT_A_GLANCE,
    programme: {
      eyebrow: 'The Programme',
      heading: 'Clarity before confidence.',
      description:
        'Students and parents need clarity on eligibility, exemptions, paper progression, preparation and career direction. EdgeX Learning helps them understand the route before admission and provides structured support once the journey begins.',
    },
    timeline: {
      title: 'ACCA',
      subtitle: 'By Association of Chartered Certified Accountants',
      milestones: [
        {
          period: '2025-26',
          title: 'Standard XII',
          type: 'primary',
          notes: ['Register with ACCA'],
        },
        {
          period: '2026',
          title: 'Applied Knowledge Level',
          type: 'primary',
          notes: ['On-Demand CBE exams'],
        },
        {
          period: 'March 2027',
          title: 'Graduation - Year 1',
          type: 'branch',
          notes: ['Parallel undergraduate study'],
        },
        {
          period: '2027-28',
          title: 'Applied Skills Level',
          type: 'primary',
          notes: ['Exams held every quarter'],
        },
        {
          period: 'March 2028',
          title: 'Graduation - Year 2',
          type: 'branch',
          notes: ['Exemption & paper progression tracking'],
        },
        {
          period: '2028-30',
          title: 'PER (Practical Experience Requirement)',
          type: 'branch',
          notes: ['3 Years relevant practical experience'],
        },
        {
          period: 'Mar 2029',
          title: 'Graduation - Year 3',
          type: 'branch',
          notes: ['Complete undergraduate graduation'],
        },
        {
          period: '2028-29',
          title: 'Strategic Professional Level',
          type: 'primary',
          notes: ['Exams held every quarter'],
        },
        {
          period: '2030',
          title: 'ACCA Member',
          type: 'milestone',
          notes: ['Clear all 13 exams', 'Complete PER & EPSM'],
        },
      ],
    },
    highlightsHeading: 'Is this the right programme for you?',
    highlights: [
      'Students interested in accounting, audit or finance careers.',
      'Learners seeking an internationally recognised qualification.',
      'Students who prefer application-oriented assessment.',
      'Families who want pathway counselling before committing.',
    ],
    outcomesHeading: 'More than syllabus completion.',
    outcomes: [
      'Paper-wise clarity',
      'Applied learning',
      'Exam practice',
      'Career context',
    ],
    includes: SHARED_COURSE_INCLUDES,
    quickLinks: [],
  },
};

export const COURSE_ROUTE_LIST = Object.keys(COURSE_PAGES);
