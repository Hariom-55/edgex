import { QUICK_CONTACT } from './siteContent';

export const LEGAL_PAGES = {
  '/terms-conditions': {
    route: '/terms-conditions',
    pageTitle: 'Terms & Conditions — EdgeX Learning',
    eyebrow: 'Legal Information',
    title: 'Terms & Conditions',
    subtitle:
      'Welcome to EdgeX Learning. By accessing our website or using our services, you agree to comply with the following Terms & Conditions. Please read them carefully before enrolling in any course or programme.',
    crossLink: {
      label: 'Read Privacy Policy',
      route: '/privacy-policy-3',
    },
    sections: [
      {
        id: 'course-enrolment',
        number: '01',
        title: 'Course Enrolment',
        paragraphs: [
          'Course availability, batch schedules, faculty, duration and delivery format may vary depending on the programme.',
          'Students are required to provide accurate information during registration and enrolment.',
        ],
      },
      {
        id: 'fees-payments',
        number: '02',
        title: 'Fees & Payments',
        paragraphs: [
          'Course fees must be paid according to the payment terms communicated at the time of enrolment.',
          'Applicable payment, cancellation and refund policies may vary by course. Please confirm the relevant policy before making a payment.',
        ],
      },
      {
        id: 'course-content',
        number: '03',
        title: 'Course Content',
        paragraphs: [
          'All course materials, including videos, notes, presentations, study material and other resources provided by EdgeX Learning are intended for enrolled students.',
          'Course content may not be copied, reproduced, distributed, resold or shared without prior written permission.',
        ],
      },
      {
        id: 'online-classes-recorded-content',
        number: '04',
        title: 'Online Classes & Recorded Content',
        paragraphs: [
          'Where applicable, access to online classes and recorded lectures will be provided according to the specific course or batch.',
          'Recorded content, if provided, may be available only for the duration specified for that course.',
        ],
      },
      {
        id: 'student-conduct',
        number: '05',
        title: 'Student Conduct',
        paragraphs: [
          'Students are expected to maintain respectful and appropriate behaviour towards faculty, staff and other students.',
          'Any misuse of course content, unauthorised sharing of material or disruptive behaviour may result in suspension or termination of access.',
        ],
      },
      {
        id: 'website-information',
        number: '06',
        title: 'Website Information',
        paragraphs: [
          'We make reasonable efforts to keep the information on our website accurate and updated.',
          'Course details, schedules, faculty, fees and other information may change when required.',
        ],
      },
      {
        id: 'intellectual-property',
        number: '07',
        title: 'Intellectual Property',
        paragraphs: [
          'All content, branding, logos, graphics, videos, text and educational materials belonging to EdgeX Learning are protected by applicable intellectual property laws.',
        ],
      },
      {
        id: 'changes-to-terms',
        number: '08',
        title: 'Changes to Terms',
        paragraphs: [
          'EdgeX Learning reserves the right to update these Terms & Conditions when necessary. Updated terms will be published on this page.',
        ],
      },
    ],
    contactCallout: {
      heading: 'Have a Question?',
      descriptionPrefix: 'For any questions regarding these Terms & Conditions, please contact us at',
      email: QUICK_CONTACT.email,
    },
  },
  '/privacy-policy-3': {
    route: '/privacy-policy-3',
    pageTitle: 'Privacy Policy — EdgeX Learning',
    eyebrow: 'Legal & Privacy',
    title: 'Privacy Policy',
    subtitle:
      'At EdgeX Learning, we respect your privacy and are committed to protecting the personal information you share with us.',
    crossLink: {
      label: 'Read Terms & Conditions',
      route: '/terms-conditions',
    },
    sections: [
      {
        id: 'privacy-policy',
        number: '01',
        title: 'Privacy Policy',
        paragraphs: [
          'At EdgeX Learning, we respect your privacy and are committed to protecting the personal information you share with us.',
          'This Privacy Policy explains how we collect, use and protect your information when you visit our website, enquire about our courses, register for a programme or use our services.',
        ],
      },
      {
        id: 'information-we-collect',
        number: '02',
        title: 'Information We Collect',
        paragraphs: ['Depending on how you interact with us, we may collect information such as:'],
        bullets: [
          'Name',
          'Phone number',
          'Email address',
          'Course or programme preferences',
          'Enquiry details',
          'Payment and transaction information',
          'Information voluntarily provided through forms or communication',
        ],
      },
      {
        id: 'how-we-use-your-information',
        number: '03',
        title: 'How We Use Your Information',
        paragraphs: ['Your information may be used to:'],
        bullets: [
          'Respond to your enquiries',
          'Provide course and admission information',
          'Process registrations and payments',
          'Communicate important course updates',
          'Provide customer and student support',
          'Improve our website and services',
          'Share relevant programme information',
        ],
      },
      {
        id: 'information-protection',
        number: '04',
        title: 'Information Protection',
        paragraphs: [
          'We take reasonable measures to protect your personal information from unauthorised access, misuse or disclosure.',
          'We do not sell or knowingly share your personal information with third parties for purposes unrelated to providing our services, except where required by law or necessary to deliver a requested service.',
        ],
      },
      {
        id: 'cookies',
        number: '05',
        title: 'Cookies',
        paragraphs: [
          'Our website may use cookies and similar technologies to improve website functionality, understand visitor behaviour and enhance your experience.',
        ],
      },
      {
        id: 'updates-to-this-policy',
        number: '06',
        title: 'Updates to This Policy',
        paragraphs: [
          'We may update this Privacy Policy from time to time. Any changes will be reflected on this page.',
        ],
      },
    ],
    contactCallout: {
      heading: 'Questions About Your Privacy?',
      descriptionPrefix: 'For questions regarding this Privacy Policy, please contact us at',
      email: QUICK_CONTACT.email,
    },
  },
};

export const LEGAL_ROUTE_ALIASES = {
  '/privacy-policy': '/privacy-policy-3',
};
