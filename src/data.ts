import wordpress from './content/index.json';
import portfolio from './content/portfolio.json';

export type Post = (typeof wordpress.entries)[number];
export type ContentEntry = Post | (typeof portfolio)[number];
export type Project = ContentEntry;
export const posts = wordpress.entries
  .filter((entry) => entry.kind === 'post')
  .sort((a, b) => b.published.localeCompare(a.published));
export const portfolioProjects = portfolio;
export const projects = [
  ...portfolioProjects,
  ...wordpress.entries.filter((entry) => entry.kind === 'portfolio'),
];
export const entries = [...wordpress.entries, ...portfolioProjects];
export const archives = wordpress.archives;
