import {
  BookOpen,
  Hammer,
  Handshake,
  Share2,
  ShieldCheck,
  UserPlus,
  Users,
} from 'lucide-react';
import { emailTemplates } from '@/content/emails';
import { org } from '@/content/organisation';

// The home page's text. The page title and subtitle are the association's
// legal and English names from organisation.ts.

// Also the default for a page that sets no title or description of its own.
export const meta = {
  title: org.name,
  description: `${org.legalName} — ${org.alternateName}, Vinež, ${org.address.country}.`,
};

export const hero = {
  intro: `A non-profit association from ${org.address.city}, ${org.address.country}, promoting IT, computing and digital technologies as well as fostering a culture of innovation and entrepreneurship. Run by volunteers from the community.`,
  join: 'Become a member',
  about: 'About the association',
};

export const whatWeDo = {
  title: 'What we do',
  items: [
    {
      icon: BookOpen,
      title: 'Learn together',
      text: 'Explore IT, computing and digital technologies with people who share your curiosity.',
    },
    {
      icon: Hammer,
      title: 'Build real projects',
      text: 'Turn ideas into working projects and grow an entrepreneurial mindset.',
    },
    {
      icon: Share2,
      title: 'Share what you know',
      text: 'Pass your knowledge on, so the whole community grows with it.',
    },
    {
      icon: Users,
      title: 'Open to everyone',
      text: 'Students, hobbyists and professionals, whether you are just starting out or have years of experience.',
    },
  ],
};

export const involved = {
  title: 'Get involved',
  lead: 'Each link opens a ready-made email, so you only fill in the details.',
  // Each one opens a ready-made email.
  ways: [
    {
      icon: UserPlus,
      title: 'Become a member',
      text: 'Join the association and learn, build and share alongside others.',
      email: emailTemplates.membership,
    },
    {
      icon: Handshake,
      title: 'Propose a collaboration',
      text: 'Have an idea for a project, event or partnership? Tell us about it.',
      email: emailTemplates.collaboration,
    },
    {
      icon: ShieldCheck,
      title: 'Report a security issue',
      text: 'Found something wrong on our systems? Let us know privately.',
      email: emailTemplates.security,
    },
  ],
};

export const volunteers = {
  title: 'Run by volunteers',
  lead: 'The association is led by people who give their own time to it.',
  leadership: 'Leadership',
  team: 'Team',
  more: 'Meet the people',
};

export const registered = {
  title: 'Officially registered',
  lead: 'Listed in the Croatian Register of Associations.',
  more: 'All official details',
};
