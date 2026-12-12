import { useTranslations } from 'next-intl';
import { profile } from '@/content';
import type { ContactState } from '@/lib/contact/schema';
import { contactTokens } from '@/lib/site';
import { Section } from '@/components/ui/Section';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TerminalWindow } from '@/components/ui/TerminalWindow';
import { ContactForm } from './ContactForm';
import { ContactReveal } from './Reveal';

export function Contact({
  action,
}: {
  action: (prev: ContactState, data: FormData) => Promise<ContactState>;
}) {
  const t = useTranslations('Contact');
  const ts = useTranslations('Stage');
  const tokens = contactTokens();

  return (
    <Section id="contact" labelledBy="contact-title">
      <SectionHeader
        id="contact-title"
        stage={8}
        stageLabel={ts('label')}
        title={ts('contact.title')}
        comment={ts('contact.comment')}
      />
      <div className="grid-12">
        <div className="col-span-12 lg:col-span-7" data-reveal>
          <h3 className="text-hud text-muted mb-4">{t('formTitle')}</h3>
          <ContactForm action={action} />
        </div>
        <div className="col-span-12 lg:col-span-4 lg:col-start-9" data-reveal>
          <TerminalWindow title="cat ~/.contact">
            <p className="text-hud text-muted mb-3">{t('direct')}</p>
            <dl className="space-y-3 break-words">
              <div>
                <dt className="text-muted text-xs">{t('emailLabel')}</dt>
                <dd>
                  <ContactReveal token={tokens.email} kind="email" fallback={t('jsHint')} />
                </dd>
              </div>
              <div>
                <dt className="text-muted text-xs">{t('phoneLabel')}</dt>
                <dd>
                  <ContactReveal token={tokens.phone} kind="phone" fallback={t('jsHint')} />
                </dd>
              </div>
              <div>
                <dt className="text-muted text-xs">{t('linkedinLabel')}</dt>
                <dd>
                  <a className="link" href={profile.linkedin} target="_blank" rel="me noopener">
                    in/rohit-reddy-27626b392 ↗
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-muted text-xs">{t('githubLabel')}</dt>
                <dd>
                  <a className="link" href={profile.github} target="_blank" rel="me noopener">
                    github.com/rohitreddy-github ↗
                  </a>
                </dd>
              </div>
            </dl>
          </TerminalWindow>
        </div>
      </div>
    </Section>
  );
}
