import { academicsSchema } from './schema';

// §9.3
export const academics = academicsSchema.parse({
  degrees: [
    {
      title: {
        en: 'B.Tech, Computer Science and Engineering',
        de: 'B.Tech, Informatik (Computer Science and Engineering)',
      },
      institution: 'SRM University-AP',
      period: {
        en: 'Aug 2023 – Jun 2027 (expected)',
        de: 'Aug. 2023 – Jun. 2027 (voraussichtlich)',
      },
      grade: { en: 'CGPA 8.51 / 10 (85.1%)', de: 'CGPA 8,51 / 10 (85,1 %)' },
    },
    {
      // Stream (MPC?) is unconfirmed, so the spec says to write just "Intermediate Education".
      title: { en: 'Intermediate Education', de: 'Intermediate Education (Sekundarstufe II)' },
      institution: 'Pragathi Junior College',
      board: 'Board of Intermediate Education AP',
      period: { en: '2021 – 2023', de: '2021 – 2023' },
      grade: { en: '90.5%', de: '90,5 %' },
      todo: 'TODO(ROHIT): confirm stream (MPC?)',
    },
    {
      title: { en: 'Secondary (SSC)', de: 'Sekundarabschluss (SSC)' },
      institution: 'Bhashyam E.M High School',
      period: { en: '2021', de: '2021' },
      grade: { en: '100%', de: '100 %' },
    },
  ],
  coursework: [
    {
      group: { en: 'Core', de: 'Grundlagen' },
      items: [
        'Data Structures & Algorithms',
        'OOP',
        'Operating Systems',
        'Computer Networks',
        'Computer Organization & Architecture',
        'Automata & Compiler Design',
        'Software Engineering',
      ],
    },
    {
      group: { en: 'Systems', de: 'Systeme' },
      items: [
        'Distributed Cloud Computing',
        'Parallel & Distributed Computing',
        'Distributed Operating Systems',
        'Edge Computing',
      ],
    },
    { group: { en: 'AI', de: 'KI' }, items: ['Machine Learning', 'Generative AI'] },
    { group: { en: 'Dev', de: 'Entwicklung' }, items: ['Full Stack Development'] },
  ],
  scores: [
    { label: 'IELTS Academic', value: '7.5' },
    { label: 'dMAT', value: '281/400', sub: { en: '80%', de: '80 %' } },
    {
      label: 'Deutsch',
      value: 'A2',
      sub: { en: 'preparing for B1', de: 'in Vorbereitung auf B1' },
    },
  ],
  languages: [
    {
      name: { en: 'English', de: 'Englisch' },
      level: { en: 'C1 · IELTS 7.5', de: 'C1 · IELTS 7.5' },
    },
    { name: { en: 'German', de: 'Deutsch' }, level: { en: 'A2', de: 'A2' } },
    { name: { en: 'Telugu', de: 'Telugu' }, level: { en: 'Native', de: 'Muttersprache' } },
    { name: { en: 'Hindi', de: 'Hindi' }, level: { en: 'Fluent', de: 'Fließend' } },
  ],
});
