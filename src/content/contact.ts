import {
  FileText,
  Handshake,
  ShieldCheck,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { emailTemplates } from '@/content/emails';
import { terms } from '@/content/organisation';

// The contact page's text, in page order.

export const meta = {
  title: 'Contact — StegNet',
  description:
    'Contact Udruga za digitalne tehnologije StegNet — email, registered office address in Labin, Istria, Croatia, and official registration details.',
};

export const hero = {
  badge: 'Get in touch',
  title: 'Contact us',
  intro:
    'Questions about the association, membership or collaboration? Email is the best way to reach us — we read every message.',
};

export const channels = {
  label: 'Contact channels',
  email: {
    title: 'Email',
    lead: 'The fastest way to reach the association.',
    action: 'Write to us',
  },
  office: {
    title: terms.seat,
    lead: 'Registered office',
    action: 'Open in Maps',
  },
};

export const topicsSection = {
  title: "What's it about?",
  lead: 'Pick a topic and your email app opens with a ready-made subject and outline, so your message reaches the right hands faster.',
  noEmailApp:
    'No email app set up? Copy the address above and write to us from your webmail.',
};

export const dataProtection = {
  title: 'Data protection',
  lead: 'For anything about your personal data, write to our Data Protection Officer.',
  role: 'Data Protection Officer',
  action: 'Write to the DPO',
  policy: 'Privacy policy',
  byPost:
    'You can also write to our registered office, marked “For the Data Protection Officer”.',
};

export const details = {
  title: 'Official details',
  lead: 'For invoices, donations and official correspondence.',
};

// Each topic opens a ready-made email.
export const topics: {
  title: string;
  description: string;
  icon: LucideIcon;
  subject: string;
  body: string;
}[] = [
  {
    title: 'Membership',
    description: 'Joining the association or questions about being a member.',
    icon: Users,
    ...emailTemplates.membership,
  },
  {
    title: 'Collaboration',
    description: 'Partnerships, joint projects, events or sponsorship.',
    icon: Handshake,
    ...emailTemplates.collaboration,
  },
  {
    title: 'Security report',
    description: 'Responsibly disclose a vulnerability in one of our systems.',
    icon: ShieldCheck,
    ...emailTemplates.security,
  },
  {
    title: 'Official matters',
    description: 'Invoices, documents and administrative correspondence.',
    icon: FileText,
    ...emailTemplates.official,
  },
];
