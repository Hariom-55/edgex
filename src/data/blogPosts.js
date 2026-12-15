import { BLOG_POSTS_PART_1 } from './blogPostsPart1';
import { BLOG_POSTS_PART_2 } from './blogPostsPart2';

export const BLOG_POSTS = [...BLOG_POSTS_PART_1, ...BLOG_POSTS_PART_2];

export const BLOG_POST_BY_ROUTE = BLOG_POSTS.reduce((acc, post) => {
  acc[post.route] = post;
  return acc;
}, {});

export const RECENT_BLOG_POSTS = BLOG_POSTS.slice(0, 5);

export const BLOG_CATEGORIES = [
  { name: 'All', count: BLOG_POSTS.length },
  {
    name: 'Blog',
    count: BLOG_POSTS.filter((p) => p.category === 'Blog').length,
  },
  {
    name: 'Uncategorized',
    count: BLOG_POSTS.filter((p) => p.category === 'Uncategorized').length,
  },
];
