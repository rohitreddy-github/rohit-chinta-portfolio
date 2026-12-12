import { z } from 'zod';
import { stationSchema } from './schema';

// §9.1: U-Bahn line map, chronological. Research items use year-only dates until confirmed.
export const researchDatesTodo = 'TODO(ROHIT): exact start dates for research items.';

export const stations = z.array(stationSchema).parse([
  {
    id: 'sports-council',
    line: 'leadership',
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
    line: 'leadership',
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
    line: 'leadership',
    date: { en: '2025', de: '2025' },
    title: { en: 'Head of Committee, UDGAM 2025', de: 'Komiteeleiter, UDGAM 2025' },
    org: { en: 'SRM University-AP', de: 'SRM University-AP' },
    description: {
      en: 'National-level university sports event.',
      de: 'Universitäres Sportevent auf nationaler Ebene.',
    },
  },
  {
    id: 'salesforce',
    line: 'industry',
    date: { en: 'May – Jul 2025', de: 'Mai – Jul. 2025' },
    title: { en: 'Salesforce Developer Intern', de: 'Salesforce-Developer-Praktikant' },
    org: {
      en: 'Smart Bridge · Remote, AICTE virtual internship',
      de: 'Smart Bridge · Remote, virtuelles AICTE-Praktikum',
    },
    description: {
      en: 'Apex triggers and classes automating workflows, cutting manual data entry by ~20%.',
      de: 'Apex-Trigger und -Klassen zur Automatisierung von Workflows – rund 20 % weniger manuelle Dateneingabe.',
    },
    details: [
      { en: 'Apex unit tests with >85% coverage.', de: 'Apex-Unit-Tests mit über 85 % Abdeckung.' },
      {
        en: 'Custom objects and Master-Detail data models.',
        de: 'Custom Objects und Master-Detail-Datenmodelle.',
      },
      { en: 'Agentblazer Champion programme.', de: 'Agentblazer-Champion-Programm.' },
    ],
  },
  {
    id: 'res-uav',
    line: 'research',
    date: { en: '2025 – present', de: '2025 – heute' },
    title: { en: 'UAV MA-CVaR-TS study', de: 'UAV-Studie MA-CVaR-TS' },
    org: { en: 'First author · submitted', de: 'Erstautor · eingereicht' },
    description: {
      en: 'Risk-aware hover-position selection for aerial base stations.',
      de: 'Risikobewusste Wahl der Schwebeposition für fliegende Basisstationen.',
    },
    ref: 'ma-cvar-ts-uav',
  },
  {
    id: 'res-sailmcalm',
    line: 'research',
    date: { en: '2025 – present', de: '2025 – heute' },
    title: { en: 'SailmCalm wearable', de: 'SailmCalm-Wearable' },
    org: { en: 'Co-author', de: 'Mitautor' },
    description: {
      en: 'Edge-AI glove prototype for tremor-related classification.',
      de: 'Edge-AI-Handschuh-Prototyp zur Klassifikation tremorbezogener Bewegungen.',
    },
    ref: 'sailmcalm',
  },
  {
    id: 'res-vcci',
    line: 'research',
    date: { en: '2026 – present', de: '2026 – heute' },
    title: { en: 'VCCI edge-AI project', de: 'Edge-AI-Projekt VCCI' },
    org: { en: 'Seed grant · ongoing', de: 'Seed Grant · laufend' },
    description: {
      en: 'Multimodal cabin-comfort index computed on the device.',
      de: 'Multimodaler Komfortindex für den Innenraum, direkt auf dem Gerät berechnet.',
    },
    ref: 'vcci',
  },
  {
    id: 'graduation',
    line: 'terminus',
    date: { en: 'Jun 2027', de: 'Jun. 2027' },
    title: { en: 'B.Tech CSE — graduation', de: 'B.Tech Informatik — Abschluss' },
    org: { en: 'SRM University-AP', de: 'SRM University-AP' },
    description: {
      en: 'Next stop: M.Sc. · Germany · WS 2027 ▸',
      de: 'Nächster Halt: M.Sc. · Deutschland · WS 2027 ▸',
    },
  },
]);
