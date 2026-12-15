/**
 * Subjects: the fixed, site-wide shelf a post or project belongs to.
 *
 * This sits one level above tags. Tags stay free-form and per-post
 * (`tags: ["Tailwind", "CSS"]`); a subject is one of these five and
 * every blog post and project carries exactly one.
 */
export const SUBJECTS = [
  'AI/ML',
  'Algorithms',
  'System Design',
  'Web Development',
  'Engineering Practices',
] as const;

export type Subject = (typeof SUBJECTS)[number];
