import { z } from 'zod';
import { l10n } from './schema';

// Source: SRM University-AP grade cards for semesters 1-6 (exam month, SGPA, CGPA, credits earned).
// Semester 7: values from Rohit.
const semesterSchema = z.object({
  n: z.number().int().min(1).max(8),
  period: l10n,
  sgpa: z.string().optional(),
  cgpa: z.string().optional(),
  credits: z.number().optional(),
  done: z.boolean(),
});

export const semesters = z.array(semesterSchema).parse([
  {
    n: 1,
    period: { en: 'Dec 2023', de: 'Dez. 2023' },
    sgpa: '7.53',
    cgpa: '7.53',
    credits: 19,
    done: true,
  },
  {
    n: 2,
    period: { en: 'May 2024', de: 'Mai 2024' },
    sgpa: '7.84',
    cgpa: '7.68',
    credits: 19,
    done: true,
  },
  {
    n: 3,
    period: { en: 'Dec 2024', de: 'Dez. 2024' },
    sgpa: '8.32',
    cgpa: '7.92',
    credits: 22,
    done: true,
  },
  {
    n: 4,
    period: { en: 'May 2025', de: 'Mai 2025' },
    sgpa: '8.90',
    cgpa: '8.16',
    credits: 20,
    done: true,
  },
  {
    n: 5,
    period: { en: 'Dec 2025', de: 'Dez. 2025' },
    sgpa: '9.03',
    cgpa: '8.40',
    credits: 30,
    done: true,
  },
  {
    n: 6,
    period: { en: 'May 2026', de: 'Mai 2026' },
    sgpa: '9.00',
    cgpa: '8.51',
    credits: 26,
    done: true,
  },
  {
    n: 7,
    period: { en: 'Dec 2026', de: 'Dez. 2026' },
    sgpa: '9.44',
    cgpa: '8.57',
    credits: 9,
    done: true,
  },
  {
    n: 8,
    period: { en: 'To be completed by Jun 2027', de: 'Abschluss bis Jun. 2027' },
    done: false,
  },
]);
