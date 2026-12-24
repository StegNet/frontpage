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

// Jump links target the <section>s, not their headings: sections carry
// scroll-mt-24 (room for the fixed nav) and aren't shifted by `reveal`.
export const sections = [
  { id: 'mission', label: 'Mission' },
  { id: 'audience', label: "Who it's for" },
  { id: 'leadership', label: 'Leadership' },
  { id: 'team', label: 'Team' },
  { id: 'details', label: 'Official details' },
] as const;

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
