import { useLocale, useTranslations } from 'next-intl';
import { profile } from '@/content';
import { contactTokens } from '@/lib/site';
import { ContactReveal } from '@/components/contact/Reveal';

export function Footer() {
  const t = useTranslations('Footer');
  const tc = useTranslations('Contact');
  const locale = useLocale();
  const tokens = contactTokens();

  return (
    <footer className="border-line mt-10 border-t">
      <div className="wrap grid-12 py-12 text-sm">
        <div className="col-span-12 md:col-span-5">
          <p className="text-muted font-mono">
            <span className="prompt">rohit@srm-ap:~$</span> exit
          </p>
          <p className="text-accent-ink mt-1 font-mono">{t('closed')}</p>
          <p className="text-muted mt-6">{t('source')}</p>
        </div>

        {/* Impressum-style block (§11.3): a German touch, not a legal requirement here */}
        <address id="impressum" className="col-span-12 not-italic md:col-span-4">
          <h2 className="text-hud text-muted mb-3">{t('impressum')}</h2>
          <p className="text-muted">{t('responsible')}:</p>
          <p className="font-medium">{profile.name}</p>
          <p>{profile.location[locale as 'en' | 'de']}</p>
          <p>
            {tc('emailLabel')}:{' '}
            <ContactReveal token={tokens.email} kind="email" fallback={tc('jsHint')} />
          </p>
          <p>
            {tc('phoneLabel')}:{' '}
            <ContactReveal token={tokens.phone} kind="phone" fallback={tc('jsHint')} />
          </p>
        </address>

        <nav aria-label="Footer" className="col-span-12 md:col-span-3">
          <ul className="space-y-2">
            <li>
              <a className="link" href={`/${locale}/privacy`}>
                {t('privacy')}
              </a>
            </li>
            <li>
              <a className="link" href={`/${locale}/cv`}>
                {t('cvPage')}
              </a>
            </li>
            <li>
              <a className="link" href={profile.github} rel="me noopener" target="_blank">
                GitHub ↗
              </a>
            </li>
            <li>
              <a className="link" href={profile.linkedin} rel="me noopener" target="_blank">
                LinkedIn ↗
              </a>
            </li>
          </ul>
        </nav>

        {locale === 'de' ? (
          <p className="border-line text-muted col-span-12 border-t pt-6 font-mono text-xs">
            {t('deNote')}
          </p>
        ) : null}
      </div>
    </footer>
  );
}
