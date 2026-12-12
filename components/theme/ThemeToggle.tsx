'use client';

import { getTheme, setTheme } from '@/lib/theme';
import { ICON_MOON, ICON_SUN } from '@/lib/pixel';
import { PixelIcon } from '@/components/ui/PixelIcon';

export function ThemeToggle({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="btn-ghost btn inline-flex h-9 w-9 items-center justify-center p-0"
      aria-label={label}
      title={label}
      onClick={() => setTheme(getTheme() === 'dark' ? 'light' : 'dark')}
    >
      {/* Shows the icon of the theme you would switch TO */}
      <PixelIcon rows={ICON_SUN} size={16} className="only-dark" />
      <PixelIcon rows={ICON_MOON} size={16} className="only-light" />
    </button>
  );
}
