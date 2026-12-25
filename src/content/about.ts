import {
  BadgeCheck,
  BookOpen,
  Briefcase,
  GraduationCap,
  Hammer,
  HeartHandshake,
  Lightbulb,
  MapPin,
  Share2,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { org } from '@/content/organisation';

// The about page's text, in page order.

export const meta = {
  title: 'About — StegNet',
  description:
    'About Udruga za digitalne tehnologije StegNet — a volunteer-run, non-profit digital technologies association from Labin, Istria, Croatia: our mission, who we are for, leadership and official details.',
};

export const hero = {
  badge: 'About us',
  title: 'About StegNet',
  intro: `A volunteer-run, non-profit association from ${org.address.city}, Istria. We promote IT, computing and digital technologies, and help grow a culture of innovation and entrepreneurship in our community.`,
  join: 'Become a member',
  contact: 'Contact us',
};

// The "On this page" links. Each id is a section's id on the page.
export const jumpLinks = [
  { id: 'mission', label: 'Mission' },
  { id: 'audience', label: "Who it's for" },
  { id: 'leadership', label: 'Leadership' },
  { id: 'team', label: 'Team' },
  { id: 'details', label: 'Official details' },
] as const;

export const mission = {
  eyebrow: 'Why we exist',
  title: 'Our mission',
  statement:
    'To promote IT, computing and digital technologies, and to foster a culture of innovation and entrepreneurship in our community.',
  stepsTitle: 'How we work',
};

export const audience = {
  eyebrow: 'Our community',
  title: "Who it's for",
  lead: 'We bring together people who are curious about technology to learn, build and share knowledge.',
};

export const leadershipSection = {
  eyebrow: 'Our people',
  title: 'Leadership',
  lead: 'The people authorised to represent the association.',
};

export const teamSection = {
  eyebrow: 'Behind the scenes',
  title: 'Team',
  lead: 'The people who help run the association.',
};

export const details = {
  eyebrow: 'Registration',
  title: 'Official details',
  lead: 'For invoices, donations and official correspondence. Tap the copy icon to copy a value.',
};

export const join = {
  title: 'Curious about technology? Join us.',
  lead: 'Whether you want to become a member, propose a collaboration or just ask a question, we read every message.',
  contact: 'All contact options',
};

export const facts: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: HeartHandshake,
    title: 'Non-profit',
    text: 'We operate on a non-profit basis.',
  },
  {
    icon: Users,
    title: 'Volunteer-run',
    text: 'The association is run by volunteers.',
  },
  {
    icon: MapPin,
    title: 'Based in Istria',
    text: `Registered office in ${org.address.city}, ${org.address.country}.`,
  },
  {
    icon: BadgeCheck,
    title: 'Officially registered',
    text: 'Listed in the Croatian Register of Associations.',
  },
];

export const steps: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: BookOpen,
    title: 'Learn',
    text: 'Explore IT, computing and digital technologies alongside people who share your curiosity.',
  },
  {
    icon: Hammer,
    title: 'Build',
    text: 'Turn ideas into working projects and grow an innovative, entrepreneurial mindset.',
  },
  {
    icon: Share2,
    title: 'Share',
    text: 'Pass what you know on, so the whole community grows with it.',
  },
];

export const audiences: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: GraduationCap,
    title: 'Students',
    text: 'Go beyond the classroom and learn together with others.',
  },
  {
    icon: Lightbulb,
    title: 'Hobbyists',
    text: 'Tinker, experiment and meet people who enjoy it as much as you do.',
  },
  {
    icon: Briefcase,
    title: 'Professionals',
    text: 'Share your experience and help others take their next step.',
  },
];
