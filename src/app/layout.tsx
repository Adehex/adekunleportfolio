import type { Metadata } from 'next';
import '@fontsource-variable/inter';
import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/jetbrains-mono';
import { Providers, SiteHeader } from '@/components/site-header';
import { Footer } from '@/components/site-content';
import { ScrollReveal } from '@/components/scroll-reveal';
import { StructuredData } from '@/components/structured-data';
import { profile } from '@/data/profile';
import { siteDescription, siteOrigin } from '@/lib/site';
import './globals.css';

export const metadata: Metadata = {
  ...(siteOrigin && { metadataBase: new URL(siteOrigin) }),
  title: { default: `${profile.name} | Engineering, Software & Design`, template: `%s | ${profile.name}` },
  description: siteDescription,
  applicationName: 'ADEKUNLE.',
  robots: { index: Boolean(siteOrigin), follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body id="top">
    <Providers>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main" tabIndex={-1}>{children}</main>
      <ScrollReveal />
      <Footer />
    </Providers>
    <StructuredData data={{
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: profile.name,
      ...(siteOrigin && { url: siteOrigin, ...(profile.portrait && { image: new URL(profile.portrait, siteOrigin).href }) }),
      jobTitle: ['Mechanical Engineer', 'Software Engineer', 'Graphic Designer'],
      address: { '@type': 'PostalAddress', addressLocality: 'Lagos', addressCountry: 'NG' },
      sameAs: [profile.github, profile.linkedin],
    }} />
  </body></html>;
}
