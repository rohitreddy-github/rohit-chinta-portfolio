'use client';

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { complete, run, type Effect } from '@/lib/terminal/commands';
import { decodeContact } from '@/lib/obfuscate';
import { setTheme } from '@/lib/theme';
import { usePathname, useRouter } from '@/i18n/navigation';
import { OPEN_TERMINAL_EVENT } from '@/components/site/TerminalButton';
import { track } from '@/lib/track-client';

type Entry = { id: number; kind: 'in' | 'out'; text: string };

const PROMPT = 'rohit@srm-ap:~$';

function isTypingTarget(el: EventTarget | null) {
  if (!(el instanceof HTMLElement)) return false;
  return el.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName);
}

export function Terminal({ emailToken }: { emailToken: string }) {
  const t = useTranslations('Terminal');
  const locale = useLocale() as 'en' | 'de';
  const pathname = usePathname();
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);
  const idRef = useRef(0);

  const [entries, setEntries] = useState<Entry[]>([]);
  const [value, setValue] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState<number | null>(null);

  const push = useCallback((kind: Entry['kind'], lines: string[]) => {
    setEntries((prev) => [...prev, ...lines.map((text) => ({ id: idRef.current++, kind, text }))]);
  }, []);

  const open = useCallback(() => {
    const d = dialogRef.current;
    if (!d || d.open) return;
    restoreRef.current = document.activeElement as HTMLElement | null;
    d.showModal();
    setEntries((prev) =>
      prev.length ? prev : [{ id: idRef.current++, kind: 'out', text: t('welcome') }],
    );
    requestAnimationFrame(() => inputRef.current?.focus());
  }, [t]);

  const close = useCallback(() => dialogRef.current?.close(), []);

  // global shortcuts: ⌘K / Ctrl+K anywhere, "/" when not typing; plus the button event
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (dialogRef.current?.open) close();
        else open();
      } else if (
        e.key === '/' &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        !isTypingTarget(e.target)
      ) {
        e.preventDefault();
        open();
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener(OPEN_TERMINAL_EVENT, open);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener(OPEN_TERMINAL_EVENT, open);
    };
  }, [open, close]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    const onClose = () => restoreRef.current?.focus?.();
    d.addEventListener('close', onClose);
    return () => d.removeEventListener('close', onClose);
  }, []);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [entries]);

  function apply(effect: Effect) {
    switch (effect.type) {
      case 'clear':
        setEntries([]);
        break;
      case 'exit':
        window.setTimeout(close, 250);
        break;
      case 'download': {
        track('cv_download');
        const a = document.createElement('a');
        a.href = effect.href;
        a.download = '';
        document.body.appendChild(a);
        a.click();
        a.remove();
        break;
      }
      case 'scroll': {
        close();
        const el = document.getElementById(effect.id);
        if (el) {
          el.scrollIntoView({
            behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
          });
        } else {
          router.push(`/#${effect.id}`);
        }
        break;
      }
      case 'lang': {
        if (effect.locale === locale) break;
        router.replace(`${pathname}${window.location.hash}`, { locale: effect.locale });
        break;
      }
      case 'theme':
        setTheme(effect.theme);
        break;
      case 'open':
        window.open(effect.href, '_blank', 'noopener');
        break;
    }
  }

  function submit() {
    const input = value.trim();
    setValue('');
    setCursor(null);
    push('in', [value]);
    if (!input) return;
    const nextHistory = [...history, input].slice(-50);
    setHistory(nextHistory);
    track('terminal_cmd');
    const result = run(input, {
      locale,
      t: (k, v) => t(k as never, v as never),
      history: nextHistory,
      email: decodeContact(emailToken),
    });
    if (result.lines.length) push('out', result.lines);
    if (result.effect) apply(result.effect);
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      e.preventDefault();
      submit();
    } else if (e.key === 'Tab' && !e.shiftKey) {
      e.preventDefault();
      const c = complete(value);
      setValue(c.value);
      if (c.options.length > 1) push('out', [c.options.join('   ')]);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!history.length) return;
      const next = cursor === null ? history.length - 1 : Math.max(0, cursor - 1);
      setCursor(next);
      setValue(history[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (cursor === null) return;
      const next = cursor + 1;
      if (next >= history.length) {
        setCursor(null);
        setValue('');
      } else {
        setCursor(next);
        setValue(history[next]);
      }
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      setEntries([]);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="term-title"
      className="terminal-dialog"
      onClick={(e) => {
        if (e.target === dialogRef.current) close(); // click on backdrop
      }}
    >
      <div className="term flex h-full flex-col">
        <div className="term-bar">
          <span className="term-btns" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <h2 id="term-title" className="flex-1 font-mono text-[0.78rem] font-normal">
            {t('title')} <span className="sr-only">· {t('label')}</span>
          </h2>
          <button
            type="button"
            onClick={close}
            className="btn btn-ghost h-7 min-h-0 px-2 text-xs"
            aria-label={t('close')}
          >
            esc ✕
          </button>
        </div>
        <div
          ref={logRef}
          className="term-body min-h-0 flex-1 overflow-y-auto"
          onClick={() => inputRef.current?.focus()}
        >
          <div role="log" aria-live="polite" aria-relevant="additions">
            {entries.map((e) =>
              e.kind === 'in' ? (
                <p key={e.id} className="mt-2 break-words whitespace-pre-wrap">
                  <span className="prompt">{PROMPT}</span> {e.text}
                </p>
              ) : (
                <p key={e.id} className="text-fg/90 break-words whitespace-pre-wrap">
                  {e.text || ' '}
                </p>
              ),
            )}
          </div>
          <div className="term-input-row mt-2 flex items-center gap-2">
            <label htmlFor="term-input" className="prompt shrink-0">
              {PROMPT}
              <span className="sr-only"> {t('inputLabel')}</span>
            </label>
            <input
              id="term-input"
              ref={inputRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKeyDown}
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="send"
              className="term-input text-fg caret-yellow min-w-0 flex-1 bg-transparent font-mono"
            />
          </div>
        </div>
      </div>
    </dialog>
  );
}
