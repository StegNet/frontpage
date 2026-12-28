// Every page of the site. The top nav, the footer and the sitemap read this
// list, so a new page is added here once.
export const pages = [
  { href: '/', label: 'Home', inNav: true, inFooter: true, priority: 1 },
  {
    href: '/about',
    label: 'About',
    inNav: true,
    inFooter: true,
    priority: 0.8,
  },
  {
    href: '/contact',
    label: 'Contact',
    inNav: true,
    inFooter: true,
    priority: 0.8,
  },
  {
    href: '/privacy',
    label: 'Privacy',
    inNav: false,
    inFooter: true,
    priority: 0.3,
  },
  {
    href: '/privacy/hr',
    label: 'Privatnost',
    inNav: false,
    inFooter: false,
    priority: 0.3,
  },
] as const;

export const navLinks = pages.filter((page) => page.inNav);
export const footerLinks = pages.filter((page) => page.inFooter);
