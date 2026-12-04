// Single source of truth for the association's legal / contact details.
// Rendered on the homepage, in the footer and in the Organization JSON-LD.
export const org = {
  name: 'StegNet',
  legalName: 'Udruga za digitalne tehnologije StegNet',
  alternateName: 'StegNet Digital Technologies Association',
  url: 'https://stegnet.com',
  // Croatian personal identification number (equivalent of an EIN / tax ID).
  oib: '58269598155',
  // Registry number in the Croatian Register of Associations (Registar udruga).
  registryNumber: '18003779',
  // Shown on the contact page, in the footer and in the ready-made emails.
  email: 'management@stegnet.com',
  // The general contact named in the privacy policy.
  policyEmail: 'max@stegnet.com',
  // Data Protection Officer (GDPR art. 37–39).
  dpo: {
    name: 'Karlo Babić',
    // Contact page, footer, and "Your rights" in the privacy policy.
    email: 'data-protection@stegnet.com',
    // The DPO's own address, named under "Who we are" in the privacy policy.
    policyEmail: 'kbabic@stegnet.com',
  },
  address: {
    street: 'Vinež 332F',
    postalCode: '52220',
    city: 'Labin',
    region: 'Istra',
    country: 'Croatia',
    countryCode: 'HR',
  },
} as const;

// People authorised to represent the association.
export const leadership = [
  {
    name: 'Max Lucas Gobo',
    initials: 'MG',
    roles: ['President', 'Information Security Lead'],
    title: 'Predsjednik udruge',
  },
  {
    name: 'Noa Hrvat',
    initials: 'NH',
    roles: ['Vice President'],
    title: 'Podpredsjednik udruge',
  },
  {
    name: 'Adrian Franković',
    initials: 'AF',
    roles: ['Secretary'],
    title: 'Tajnik udruge',
  },
] as const;

// People who help run the association but don't represent it.
export const team = [
  {
    name: 'Tonka Baša',
    initials: 'TB',
    roles: ['PR Manager'],
    title: 'Voditeljica odnosa s javnošću',
  },
  {
    name: 'Karlo Babić',
    initials: 'KB',
    roles: ['Data Protection Officer'],
    title: 'Službenik za zaštitu podataka',
  },
] as const;

export const formattedAddress = `${org.address.street}, ${org.address.postalCode} ${org.address.city}, ${org.address.region}, ${org.address.country}`;

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
] as const;
