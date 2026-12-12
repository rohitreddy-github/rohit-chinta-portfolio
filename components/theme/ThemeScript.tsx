import { themeInitScript } from '@/lib/theme';

/** Inline, render-blocking script in <head>: prevents a flash of the wrong theme. */
export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />;
}
