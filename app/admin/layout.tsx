import type { Metadata } from 'next';
import '../globals.css';
import { fontVariables } from '@/lib/fonts';
import { ThemeScript } from '@/components/theme/ThemeScript';

export const metadata: Metadata = {
  title: 'RNRC//OS · admin',
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminLayout({ children }: LayoutProps<'/admin'>) {
  return (
    <html lang="en" data-theme="dark" className={fontVariables} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>{children}</body>
    </html>
  );
}
