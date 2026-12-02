'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronUp, Globe } from 'lucide-react';

export type BomieLang = 'en' | 'es' | 'zh-CN';

interface LangOption {
  code: BomieLang;
  shortLabel: string;
  label: string;
  sublabel: string;
}

const LANG_OPTIONS: LangOption[] = [
  {
    code: 'en',
    shortLabel: 'EN',
    label: 'United States (English)',
    sublabel: 'Default · English',
  },
  {
    code: 'es',
    shortLabel: 'ES',
    label: 'Estados Unidos (Español)',
    sublabel: 'Español',
  },
  {
    code: 'zh-CN',
    shortLabel: '中文',
    label: '美国 (简体中文)',
    sublabel: '简体中文',
  },
];

declare global {
  interface Window {
    google?: {
      translate?: {
        TranslateElement?: new (
          options: {
            pageLanguage: string;
            includedLanguages: string;
            autoDisplay: boolean;
          },
          elementId: string
        ) => unknown;
      };
    };
    bomieGoogleTranslateInit?: () => void;
    __bomiePendingLang?: BomieLang;
  }
}

function setGoogTransCookie(lang: BomieLang) {
  if (typeof document === 'undefined') return;
  const host = window.location.hostname;
  if (lang === 'en') {
    document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.${host};`;
    if (host.includes('.')) {
      const rootDomain = host.split('.').slice(-2).join('.');
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.${rootDomain};`;
    }
    return;
  }
  const value = `/en/${lang}`;
  document.cookie = `googtrans=${value}; path=/;`;
  document.cookie = `googtrans=${value}; path=/; domain=.${host};`;
  if (host.includes('.')) {
    const rootDomain = host.split('.').slice(-2).join('.');
    document.cookie = `googtrans=${value}; path=/; domain=.${rootDomain};`;
  }
}

function readInitialLang(): BomieLang {
  if (typeof window === 'undefined') return 'en';
  const match = document.cookie.match(/(?:^|;\s*)googtrans=\/en\/([^;]+)/);
  if (match?.[1] === 'es' || match?.[1] === 'zh-CN') {
    return match[1];
  }
  const saved = window.localStorage.getItem('bomie_lang');
  if (saved === 'es' || saved === 'zh-CN') return saved;
  return 'en';
}

function triggerGoogleCombo(lang: BomieLang): boolean {
  const select = document.querySelector<HTMLSelectElement>('select.goog-te-combo');
  if (!select) return false;
  select.value = lang;
  select.dispatchEvent(new Event('change', { bubbles: true }));
  return true;
}

export default function LanguageSwitcher({
  variant = 'default',
}: {
  variant?: 'default' | 'compact';
}) {
  const [open, setOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState<BomieLang>('en');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const initial = readInitialLang();
    setCurrentLang(initial);

    // Ensure hidden Google Translate container exists once in document.body
    if (!document.getElementById('bomie_google_translate_el')) {
      const div = document.createElement('div');
      div.id = 'bomie_google_translate_el';
      div.style.display = 'none';
      document.body.appendChild(div);
    }

    window.bomieGoogleTranslateInit = () => {
      if (window.google?.translate?.TranslateElement) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: 'en',
            includedLanguages: 'en,es,zh-CN',
            autoDisplay: false,
          },
          'bomie_google_translate_el'
        );
        const pending = window.__bomiePendingLang;
        if (pending && pending !== 'en') {
          window.setTimeout(() => {
            triggerGoogleCombo(pending);
            window.__bomiePendingLang = undefined;
          }, 250);
        }
      }
    };

    if (!document.getElementById('bomie-google-translate-script')) {
      const script = document.createElement('script');
      script.id = 'bomie-google-translate-script';
      script.src =
        'https://translate.google.com/translate_a/element.js?cb=bomieGoogleTranslateInit';
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  const handleSelect = (lang: BomieLang) => {
    setOpen(false);
    if (lang === currentLang) return;

    setCurrentLang(lang);
    window.localStorage.setItem('bomie_lang', lang);
    setGoogTransCookie(lang);

    if (lang === 'en') {
      // Reload cleanly to restore pristine React English DOM
      window.location.reload();
      return;
    }

    const applied = triggerGoogleCombo(lang);
    if (!applied) {
      window.__bomiePendingLang = lang;
    }
  };

  const activeOption =
    LANG_OPTIONS.find((opt) => opt.code === currentLang) ?? LANG_OPTIONS[0];

  return (
    <div ref={containerRef} className="notranslate relative inline-block">
      {open && (
        <div
          role="menu"
          aria-label="Select site language"
          className="absolute bottom-full left-0 z-50 mb-2.5 w-64 rounded-2xl border border-violet-200/90 bg-white/95 p-1.5 shadow-xl shadow-violet-950/15 backdrop-blur-xl"
        >
          <div className="px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
            Language / Region
          </div>
          <div className="space-y-0.5">
            {LANG_OPTIONS.map((opt) => {
              const selected = opt.code === currentLang;
              return (
                <button
                  key={opt.code}
                  type="button"
                  role="menuitemradio"
                  aria-checked={selected}
                  onClick={() => handleSelect(opt.code)}
                  className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left transition cursor-pointer ${
                    selected
                      ? 'bg-violet-50 text-violet-900'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-[#161224]'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`inline-flex h-6 w-7 shrink-0 items-center justify-center rounded-md font-mono text-[10px] font-bold ${
                        selected
                          ? 'bg-violet-600 text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {opt.shortLabel}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold">{opt.label}</div>
                      <div className="text-[10px] text-slate-400">{opt.sublabel}</div>
                    </div>
                  </div>
                  {selected && <Check className="h-3.5 w-3.5 shrink-0 text-violet-700" />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={
          variant === 'compact'
            ? 'inline-flex items-center gap-1.5 rounded-full border border-[#161224]/15 bg-white/80 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-violet-800 transition hover:border-violet-400 hover:bg-white cursor-pointer'
            : 'inline-flex items-center gap-2 rounded-xl border border-violet-200/80 bg-white/90 px-3 py-1.5 text-xs font-semibold text-violet-700 shadow-sm transition hover:border-violet-400 hover:bg-violet-50/70 cursor-pointer'
        }
      >
        <Globe className={variant === 'compact' ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
        <span>{activeOption.label}</span>
        <ChevronUp
          className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>
    </div>
  );
}
