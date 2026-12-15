import { BLOG_ASSETS } from '../assets';

export const FEATURED_ARTICLE = {
  badge: 'Featured',
  category: 'Career Guidance',
  title: 'CA vs ACCA: Choosing the Right Professional Path for Your Career',
  excerpt:
    'Understanding the key differences between Chartered Accountancy and ACCA qualifications to make an informed decision.',
  meta: 'Career Planning · 8 min read',
  image: BLOG_ASSETS.caVsAcca,
  imageAlt: 'CA vs ACCA Career Guidance thumbnail',
  href: '/blog/cfa-vs-ca-vs-acca-which-finance-qualification-should-you-choose',
};

export const SIDE_ARTICLES = [
  {
    id: 'cfa-tips',
    category: 'Study Tips',
    title: 'Effective Study Strategies for CFA Level 1',
    excerpt: 'Structured approaches to tackle the CFA curriculum efficiently.',
    readTime: '5 min read',
    image: BLOG_ASSETS.cfaLevel1Tips,
    imageAlt: 'Effective Study Strategies for CFA Level 1 thumbnail',
    href: '/blog/how-to-study-for-cfa-level-1-a-6-month-plan-for-working-students-freshers',
  },
  {
    id: 'acca-demand',
    category: 'Industry',
    title: 'The Growing Demand for ACCA Professionals in India',
    excerpt: "Why globally recognised qualifications matter in today's market.",
    readTime: '6 min read',
    image: BLOG_ASSETS.accaIndiaDemand,
    imageAlt: 'Growing Demand for ACCA Professionals in India thumbnail',
    href: '/blog/acca-2027-changes-explained-new-structure-exams-what-it-means-for-indian-students',
  },
  {
    id: 'commerce-roadmap',
    category: 'Guidance',
    title: 'Choosing Commerce After 10th: A Complete Roadmap',
    excerpt: 'What parents and students should know about the commerce stream.',
    readTime: '7 min read',
    image: BLOG_ASSETS.commerceAfter10th,
    imageAlt: 'Choosing Commerce After 10th thumbnail',
    href: '/11th-12th-commerce',
  },
];
