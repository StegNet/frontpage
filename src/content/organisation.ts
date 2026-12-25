// The association's legal and contact details. Shown across the site, in the
// privacy policy and in the Organization JSON-LD.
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

export const formattedAddress = `${org.address.street}, ${org.address.postalCode} ${org.address.city}, ${org.address.region}, ${org.address.country}`;

// Rows for the OfficialDetails card. `mono` marks numbers.
const legalName = { label: 'Legal name', value: org.legalName, mono: false };
const oib = { label: 'OIB', value: org.oib, mono: true };
const registryNumber = {
  label: 'Registarski broj',
  value: org.registryNumber,
  mono: true,
};

// The about page shows every detail.
export const officialDetails = [
  legalName,
  { label: 'English name', value: org.alternateName, mono: false },
  oib,
  registryNumber,
  { label: 'Sjedište', value: formattedAddress, mono: false },
];

// The contact page shows a shorter list, because the address has its own card.
export const registrationDetails = [legalName, oib, registryNumber];
