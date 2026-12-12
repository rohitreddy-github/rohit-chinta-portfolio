import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { profile } from '@/content';
import { MONOGRAM } from '@/lib/pixel';
import { routing } from '@/i18n/routing';

export const alt = 'RNRC//OS: Rohit Nagendra Reddy Chinta';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function OgImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const l = locale === 'de' ? 'de' : 'en';
  const dir = path.join(process.cwd(), 'lib/og/fonts');
  const [barlow, silkscreen] = await Promise.all([
    readFile(path.join(dir, 'BarlowCondensed-Bold.ttf')),
    readFile(path.join(dir, 'Silkscreen-Regular.ttf')),
  ]);
  const hud = profile.hud.map((h) => h.label[l].toUpperCase()).join('  ·  ');

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: '#0b0b0a',
        color: '#f2efe6',
        padding: 64,
        fontFamily: 'Barlow',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <svg width="72" height="72" viewBox="0 0 24 24" shapeRendering="crispEdges">
          <path d={MONOGRAM.plate} fill="#f7b500" />
          <path d={MONOGRAM.letters} fill="#0b0b0a" />
        </svg>
        <div style={{ fontFamily: 'Silkscreen', fontSize: 30, letterSpacing: 2 }}>RNRC//OS</div>
      </div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          marginTop: 70,
          fontSize: 112,
          lineHeight: 1,
          color: '#f7b500',
        }}
      >
        <span>Rohit Nagendra</span>
        <span>Reddy Chinta</span>
      </div>
      <div style={{ marginTop: 28, fontSize: 40, color: '#f2efe6' }}>{profile.tagline[l]}</div>
      <div
        style={{
          marginTop: 'auto',
          display: 'flex',
          borderTop: '2px solid #2a2a26',
          paddingTop: 22,
          fontFamily: 'Silkscreen',
          fontSize: 19,
          color: '#a8a496',
        }}
      >
        {hud}
      </div>
      <div
        style={{
          position: 'absolute',
          right: 0,
          top: 0,
          width: 24,
          height: 630,
          background: '#ff5f1f',
          display: 'flex',
        }}
      />
    </div>,
    {
      ...size,
      fonts: [
        { name: 'Barlow', data: barlow, weight: 700, style: 'normal' },
        { name: 'Silkscreen', data: silkscreen, weight: 400, style: 'normal' },
      ],
    },
  );
}
