import { emailTemplates } from '@/content/emails';

export const whatWeDo = [
  {
    title: 'Learn together',
    text: 'Explore IT, computing and digital technologies with people who share your curiosity.',
  },
  {
    title: 'Build real projects',
    text: 'Turn ideas into working projects and grow an entrepreneurial mindset.',
  },
  {
    title: 'Share what you know',
    text: 'Pass your knowledge on, so the whole community grows with it.',
  },
  {
    title: 'Open to everyone',
    text: 'Students, hobbyists and professionals, whether you are just starting out or have years of experience.',
  },
];

// Each one opens a ready-made email.
export const ways = [
  {
    title: 'Become a member',
    text: 'Join the association and learn, build and share alongside others.',
    email: emailTemplates.membership,
  },
  {
    title: 'Propose a collaboration',
    text: 'Have an idea for a project, event or partnership? Tell us about it.',
    email: emailTemplates.collaboration,
  },
  {
    title: 'Report a security issue',
    text: 'Found something wrong on our systems? Let us know privately.',
    email: emailTemplates.security,
  },
];
