import { Barlow_Condensed, IBM_Plex_Sans, JetBrains_Mono, Silkscreen } from 'next/font/google';

export const silkscreen = Silkscreen({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-silkscreen',
  display: 'swap',
});

export const barlow = Barlow_Condensed({
  weight: ['600', '700'],
  subsets: ['latin', 'latin-ext'],
  variable: '--font-barlow',
  display: 'swap',
});

export const plex = IBM_Plex_Sans({
  weight: ['400', '500'],
  style: ['normal', 'italic'],
  subsets: ['latin', 'latin-ext'],
  variable: '--font-plex',
  display: 'swap',
});

export const jetbrains = JetBrains_Mono({
  weight: ['400', '700'],
  subsets: ['latin', 'latin-ext'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const fontVariables = [silkscreen, barlow, plex, jetbrains].map((f) => f.variable).join(' ');
