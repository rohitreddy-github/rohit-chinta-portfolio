import { inventory, profile, research } from '@/content';
import { SITE_URL } from '@/lib/site';

/** JSON-LD Person (§11.5). The phone number is deliberately not included. */
export function PersonJsonLd({ locale }: { locale: 'en' | 'de' }) {
  const rune = inventory.find((g) => g.slot === 'RUNE')?.items.map((i) => i.name) ?? [];
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    givenName: 'Rohit Nagendra Reddy',
    familyName: 'Chinta',
    url: `${SITE_URL}/${locale}`,
    image: `${SITE_URL}/img/rohit.jpg`,
    description: profile.tagline[locale],
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'SRM University-AP',
      address: 'Amaravati, Andhra Pradesh, India',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Vijayawada',
      addressRegion: 'Andhra Pradesh',
      addressCountry: 'IN',
    },
    knowsAbout: [
      'Machine Learning',
      'Edge AI',
      'TinyML',
      ...rune,
      'MLOps',
      'Full-stack development',
      ...research.flatMap((r) => r.tags.slice(0, 2)),
    ],
    knowsLanguage: ['en', 'te', 'hi', 'de'],
    sameAs: [profile.linkedin, profile.github],
  };
  return (
    <script
      type="application/ld+json"
      // escape "<" so the JSON can never close the script tag
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\u003c') }}
    />
  );
}
