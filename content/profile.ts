import { profileSchema } from './schema';

// §5: exact identity values. The email address is NOT stored here: it comes from
// NEXT_PUBLIC_CONTACT_EMAIL so it never lands in the repository.
export const profile = profileSchema.parse({
  name: 'Rohit Nagendra Reddy Chinta',
  shortName: 'Rohit',
  monogram: 'RNRC',
  tagline: {
    en: 'CS undergrad · Edge AI · Risk-aware ML · Full-stack',
    de: 'Informatikstudent · Edge AI · Risikobewusstes ML · Full-Stack',
  },
  status: {
    en: 'Seeking an English-taught M.Sc. in Computer Science in Germany — Winter Semester 2027',
    de: 'Auf der Suche nach einem englischsprachigen M.Sc. Informatik in Deutschland — Wintersemester 2027',
  },
  location: {
    en: 'Vijayawada, Andhra Pradesh, India',
    de: 'Vijayawada, Andhra Pradesh, Indien',
  },
  phone: '+91 9063581122',
  linkedin: 'https://www.linkedin.com/in/rohit-reddy-27626b392/',
  github: 'https://github.com/rohitreddy-github',
  university: 'SRM University-AP, Amaravati',
  graduation: { en: 'June 2027 (expected)', de: 'Juni 2027 (voraussichtlich)' },
  // §3.4 HUD strip
  hud: [
    { key: 'lv', label: { en: 'LV.04 (4th year)', de: 'LV.04 (4. Studienjahr)' } },
    { key: 'cgpa', label: { en: 'CGPA 8.51', de: 'CGPA 8.51' } },
    { key: 'ielts', label: { en: 'IELTS 7.5', de: 'IELTS 7.5' } },
    { key: 'dmat', label: { en: 'dMAT 281/400', de: 'dMAT 281/400' } },
    { key: 'de', label: { en: 'Deutsch A2', de: 'Deutsch A2' } },
    {
      key: 'status',
      label: { en: 'Status: seeking M.Sc. WS 2027', de: 'Status: suche M.Sc. WS 2027' },
    },
  ],
});
