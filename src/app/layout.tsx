import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { Footer } from '@/components/layout/footer';
import { ThemeToggle } from '@/components/layout/theme-toggle';
import { SiteNav } from '@/components/layout/site-nav';
import { StructuredData } from '@/components/layout/structured-data';
import { PrivacyBanner } from '@/components/privacy/privacy-banner';
import { meta } from '@/content/home';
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

export const metadata: Metadata = {
  metadataBase: new URL(org.url),
  ...meta,
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    ...meta,
    url: org.url,
    siteName: org.name,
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
        <StructuredData />
        <SiteNav />
        <ThemeToggle />
        {children}
        <Footer />
        <PrivacyBanner />
      </body>
    </html>
  );
}
