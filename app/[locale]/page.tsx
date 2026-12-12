import { Suspense } from 'react';
import { getTranslations } from 'next-intl/server';
import { submitContact } from '@/app/actions/contact';
import { About } from '@/components/about/About';
import { Academics } from '@/components/academics/Academics';
import { BootSequence } from '@/components/boot/BootSequence';
import { Certifications } from '@/components/certs/Certifications';
import { Contact } from '@/components/contact/Contact';
import { Extracurriculars } from '@/components/extracurriculars/Extracurriculars';
import { Hero } from '@/components/hero/Hero';
import { HudStrip } from '@/components/hud/HudStrip';
import { Inventory } from '@/components/inventory/Inventory';
import { Projects } from '@/components/projects/Projects';
import { Research } from '@/components/research/Research';
import { Footer } from '@/components/site/Footer';
import { TopBar } from '@/components/site/TopBar';
import { PersonJsonLd } from '@/components/site/JsonLd';
import { UBahnMap } from '@/components/ubahn-map/UBahnMap';
import { RevealObserver } from '@/components/ui/Reveal';
import { resolveLocale } from '@/lib/locale';

export default async function Home({ params }: PageProps<'/[locale]'>) {
  const locale = await resolveLocale(params);
  const tb = await getTranslations({ locale, namespace: 'Boot' });

  return (
    <>
      <BootSequence
        lines={[tb('line1'), tb('line2'), tb('line3'), tb('line4')]}
        skipLabel={tb('skip')}
      />
      <TopBar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <HudStrip />
        {/* Suspense boundaries let React hydrate each stage as a separate, interruptible unit
            (shorter main-thread tasks); everything is still server-rendered HTML. */}
        <Suspense>
          <About />
        </Suspense>
        <Suspense>
          <Research />
        </Suspense>
        <Suspense>
          <Projects />
        </Suspense>
        <Suspense>
          <UBahnMap />
        </Suspense>
        <Suspense>
          <Extracurriculars />
        </Suspense>
        <Suspense>
          <Inventory />
        </Suspense>
        <Suspense>
          <Academics />
        </Suspense>
        <Suspense>
          <Certifications />
        </Suspense>
        <Suspense>
          <Contact action={submitContact} />
        </Suspense>
      </main>
      <Footer />
      <RevealObserver />
      <PersonJsonLd locale={locale} />
    </>
  );
}
