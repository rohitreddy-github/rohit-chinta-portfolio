import { z } from 'zod';
import { stationSchema } from './schema';

// §9.1: U-Bahn line map, chronological.

export const stations = z.array(stationSchema).parse([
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
