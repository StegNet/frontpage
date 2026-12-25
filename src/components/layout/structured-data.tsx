import { org, terms } from '@/content/organisation';

const data = {
  '@context': 'https://schema.org',
  '@type': 'NGO',
  name: org.name,
  legalName: org.legalName,
  alternateName: org.alternateName,
  url: org.url,
  email: org.email,
  taxID: org.oib,
  identifier: [
    {
      '@type': 'PropertyValue',
      propertyID: terms.oib,
      value: org.oib,
    },
    {
      '@type': 'PropertyValue',
      propertyID: terms.registryNumber,
      value: org.registryNumber,
    },
  ],
  address: {
    '@type': 'PostalAddress',
    streetAddress: org.address.street,
    postalCode: org.address.postalCode,
    addressLocality: org.address.city,
    addressRegion: org.address.region,
    addressCountry: org.address.countryCode,
  },
};

/** The organisation's details as schema.org data, for search engines. */
export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        // JSON.stringify leaves "<" alone, so a value containing
        // "</script>" would end this element and run as markup.
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  );
}
