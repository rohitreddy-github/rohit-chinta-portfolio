import { z } from 'zod';
import { l10n } from './schema';

const itemSchema = z.object({
  id: z.string(),
  title: l10n,
  org: l10n.optional(),
  date: l10n,
  description: l10n,
});

export const extracurriculars = z.array(itemSchema).parse([
  {
    id: 'sports-council',
    date: { en: 'Jun 2024 – May 2025', de: 'Jun. 2024 – Mai 2025' },
    title: { en: 'Member, Sports Council', de: 'Mitglied, Sports Council' },
    org: { en: 'SRM University-AP', de: 'SRM University-AP' },
    description: {
      en: 'Member of the university Sports Council.',
      de: 'Mitglied im Sports Council der Universität.',
    },
  },
  {
    id: 'msc',
    date: { en: 'Sep 2024 – Apr 2025', de: 'Sep. 2024 – Apr. 2025' },
    title: {
      en: 'Head of Events Wing & Board Member',
      de: 'Leiter des Events-Bereichs & Vorstandsmitglied',
    },
    org: { en: 'Microsoft Student Community', de: 'Microsoft Student Community' },
    description: {
      en: 'Headed the events wing and sat on the community board.',
      de: 'Leitung des Events-Bereichs und Mitglied im Vorstand der Community.',
    },
  },
  {
    id: 'udgam',
    date: { en: '2025', de: '2025' },
    title: { en: 'Head of Committee, UDGAM 2025', de: 'Komiteeleiter, UDGAM 2025' },
    org: { en: 'SRM University-AP', de: 'SRM University-AP' },
    description: {
      en: 'National-level university sports event.',
      de: 'Universitäres Sportevent auf nationaler Ebene.',
    },
  },
]);
