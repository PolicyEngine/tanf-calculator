import { PolicyEngineShell } from "@policyengine/ui-kit/layout";
import "@policyengine/ui-kit/styles.css";

import type { Metadata, Viewport } from 'next';
import './globals.css';

// The canonical address: policyengine.org serves this app through a zone
// rewrite, so links and link previews name it, not the Vercel deployment.
const SITE_URL = 'https://policyengine.org/us/tanf-calculator';
const TITLE =
  'TANF Calculator | Estimate Your TANF Benefits by State - PolicyEngine';
const DESCRIPTION =
  'Free TANF benefit calculator. Estimate your Temporary Assistance for Needy Families (TANF) cash benefits by state, household size, and income. Compare benefits across all 50 states.';
const OG_IMAGE = `${SITE_URL}/policyengine-logo.png`;
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';
const LOGO_PATH = `${BASE_PATH}/policyengine-logo.png`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'TANF calculator',
    'TANF benefits',
    'Temporary Assistance for Needy Families',
    'welfare calculator',
    'cash assistance',
    'state benefits',
    'poverty assistance',
    'PolicyEngine',
  ],
  alternates: { canonical: SITE_URL },
  robots: { index: true, follow: true },
  icons: {
    icon: LOGO_PATH,
    apple: LOGO_PATH,
  },
  openGraph: {
    type: 'website',
    title: 'TANF Calculator | Estimate Your TANF Benefits by State',
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: 'PolicyEngine',
    images: [
      {
        url: OG_IMAGE,
        alt: 'PolicyEngine TANF Calculator',
      },
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary',
    title: 'TANF Calculator | Estimate Your TANF Benefits by State',
    description:
      'Free TANF benefit calculator. Estimate your TANF cash benefits by state, household size, and income. Compare benefits across all 50 states.',
    images: [
      {
        url: OG_IMAGE,
        alt: 'PolicyEngine TANF Calculator',
      },
    ],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1.0,
  themeColor: '#319795',
};

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'TANF Calculator',
  description:
    'Estimate your Temporary Assistance for Needy Families (TANF) cash benefits by state, household size, and income.',
  url: SITE_URL,
  applicationCategory: 'FinanceApplication',
  operatingSystem: 'All',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  author: {
    '@type': 'Organization',
    name: 'PolicyEngine',
    url: 'https://policyengine.org',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
      </head>
      <body>
        <noscript>
          <h1>TANF Calculator</h1>
          <p>
            This TANF (Temporary Assistance for Needy Families) calculator
            helps you estimate your cash assistance benefits by state, household
            size, and income. Please enable JavaScript to use the interactive
            calculator.
          </p>
          <p>
            Visit <a href="https://policyengine.org">PolicyEngine.org</a> for
            more policy analysis tools.
          </p>
        </noscript>
        <PolicyEngineShell country="us">{children}</PolicyEngineShell>
      </body>
    </html>
  );
}
