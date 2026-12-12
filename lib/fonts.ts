import { Barlow_Condensed, IBM_Plex_Sans, JetBrains_Mono, Silkscreen } from 'next/font/google';

// The "latin" subset already covers German (ä ö ü ß, U+00C0–00FF). Keeping the number of
// preloaded font files small is the single biggest win for mobile Lighthouse.

export const silkscreen = Silkscreen({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-silkscreen',
  display: 'swap',
});

export const barlow = Barlow_Condensed({
  weight: ['600', '700'],
  subsets: ['latin'],
  variable: '--font-barlow',
  display: 'swap',
});

export const plex = IBM_Plex_Sans({
  weight: ['400', '500'],
  subsets: ['latin'],
  variable: '--font-plex',
  display: 'swap',
});

export const jetbrains = JetBrains_Mono({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
  preload: false, // code/terminal text is never the LCP element
});

export const fontVariables = [silkscreen, barlow, plex, jetbrains].map((f) => f.variable).join(' ');
