import {
  FileText,
  Handshake,
  ShieldCheck,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { emailTemplates } from '@/content/emails';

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
