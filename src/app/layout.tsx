import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { Footer } from '@/components/layout/footer';
import { ThemeToggle } from '@/components/layout/theme-toggle';
import { PrivacyBanner } from '@/components/privacy/privacy-banner';
import { SiteNav } from '@/components/layout/site-nav';
import { org } from '@/content/organisation';
import { themeScript } from '@/lib/theme';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const siteDescription =
  'Udruga za digitalne tehnologije StegNet — StegNet Digital Technologies Association, Vinež, Croatia.';

export const metadata: Metadata = {
  metadataBase: new URL('https://stegnet.com'),
  title: 'StegNet',
  description: siteDescription,
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'StegNet',
    description: siteDescription,
    url: 'https://stegnet.com',
    siteName: 'StegNet',
    type: 'website',
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
      // The theme script adds a class here before React starts.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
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
                  propertyID: 'OIB',
                  value: org.oib,
                },
                {
                  '@type': 'PropertyValue',
                  propertyID: 'Registarski broj',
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
            })
              // JSON.stringify leaves "<" alone, so a value containing
              // "</script>" would end this element and run as markup.
              .replace(/</g, '\\u003c'),
          }}
        />
        <SiteNav />
        <div className="fixed top-4 right-4 z-50">
          <ThemeToggle />
        </div>
        {children}
        <Footer />
        <PrivacyBanner />
      </body>
    </html>
  );
}
