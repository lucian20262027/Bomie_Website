import Link from 'next/link';
import FooterInsightsForm from './FooterInsightsForm';
import LanguageSwitcher from './LanguageSwitcher';

const partnerRows = [
  [
    {
      name: 'Google Gemini',
      wordmark: (
        <span className="inline-flex items-center gap-2">
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0" aria-hidden="true">
            <defs>
              <linearGradient id="bomieGeminiGradMini" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#1C7EFF" />
                <stop offset="55%" stopColor="#8E75FF" />
                <stop offset="100%" stopColor="#D96570" />
              </linearGradient>
            </defs>
            <path
              d="M12 2C12.7 7.1 16.9 11.3 22 12C16.9 12.7 12.7 16.9 12 22C11.3 16.9 7.1 12.7 2 12C7.1 11.3 11.3 7.1 12 2Z"
              fill="url(#bomieGeminiGradMini)"
            />
          </svg>
          <span className="text-[15px] font-semibold tracking-tight text-slate-800">Google Gemini</span>
        </span>
      ),
    },
    {
      name: 'OpenAI',
      wordmark: (
        <span className="inline-flex items-center gap-2">
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0" aria-hidden="true">
            <circle cx="12" cy="12" r="9" stroke="#0F172A" strokeWidth="1.9" />
            <path
              d="M12 5.2L17.9 8.6V15.4L12 18.8L6.1 15.4V8.6L12 5.2Z"
              stroke="#0F172A"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <circle cx="12" cy="12" r="2.2" fill="#0F172A" />
          </svg>
          <span className="text-[15px] font-bold tracking-tight text-slate-900">OpenAI</span>
        </span>
      ),
    },
    {
      name: 'Claude',
      wordmark: (
        <span className="inline-flex items-center gap-2">
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0" aria-hidden="true">
            <path
              d="M12 2.5V21.5M2.5 12H21.5M5.3 5.3L18.7 18.7M18.7 5.3L5.3 18.7"
              stroke="#D97757"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
          </svg>
          <span className="text-[15px] font-semibold tracking-tight text-slate-800">Claude</span>
        </span>
      ),
    },
  ],
  [
    {
      name: 'Google Cloud',
      wordmark: (
        <span className="inline-flex items-center gap-2">
          <svg viewBox="0 0 28 22" fill="none" className="h-5 w-6 shrink-0" aria-hidden="true">
            <path
              d="M21.4 9.5C20.5 6.2 17.5 3.8 13.9 3.8C10.9 3.8 8.3 5.5 7 8C4.3 8.4 2.2 10.7 2.2 13.5C2.2 16.6 4.7 19.1 7.8 19.1H21C23.7 19.1 25.8 17 25.8 14.3C25.8 11.8 23.9 9.8 21.4 9.5Z"
              stroke="#4285F4"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            <path d="M7.8 19.1C4.7 19.1 2.2 16.6 2.2 13.5C2.2 10.7 4.3 8.4 7 8" stroke="#EA4335" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M7 8C8.3 5.5 10.9 3.8 13.9 3.8C16.1 3.8 18.1 4.7 19.5 6.2" stroke="#FBBC05" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M12.5 19.1H21C23.7 19.1 25.8 17 25.8 14.3" stroke="#34A853" strokeWidth="2.6" strokeLinecap="round" />
          </svg>
          <span className="text-[15px] font-semibold tracking-tight text-slate-600">Google Cloud</span>
        </span>
      ),
    },
    {
      name: 'AWS',
      wordmark: (
        <span className="inline-flex flex-col items-center leading-none">
          <span className="text-[17px] font-extrabold tracking-tight text-slate-900">aws</span>
          <svg viewBox="0 0 36 10" fill="none" className="-mt-0.5 h-2 w-8" aria-hidden="true">
            <path d="M3 2.5C12 8.2 23 8.2 32 3" stroke="#FF9900" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M29 2.2L33 2.8L31.2 6.2" stroke="#FF9900" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      ),
    },
    {
      name: 'Google Maps',
      wordmark: (
        <span className="inline-flex items-center gap-2">
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0" aria-hidden="true">
            <path
              d="M12 2.5C8.1 2.5 5 5.6 5 9.5C5 14.6 12 21.5 12 21.5C12 21.5 19 14.6 19 9.5C19 5.6 15.9 2.5 12 2.5Z"
              fill="#34A853"
            />
            <path d="M12 2.5C8.1 2.5 5 5.6 5 9.5C5 10.6 5.3 11.7 5.8 12.7L12 2.5Z" fill="#EA4335" />
            <path d="M12 2.5L18.2 12.7C18.7 11.7 19 10.6 19 9.5C19 5.6 15.9 2.5 12 2.5Z" fill="#4285F4" />
            <circle cx="12" cy="9.5" r="2.7" fill="#FFFFFF" />
          </svg>
          <span className="text-[15px] font-semibold tracking-tight text-slate-700">Google Maps</span>
        </span>
      ),
    },
  ],
  [
    {
      name: 'Cloudflare',
      wordmark: (
        <span className="inline-flex items-center gap-2">
          <svg viewBox="0 0 32 18" fill="none" className="h-4.5 w-7 shrink-0" aria-hidden="true">
            <path
              d="M23.5 15.5H6.5C3.9 15.5 2 13.7 2 11.4C2 9.4 3.5 7.7 5.5 7.4C6.4 4.2 9.4 2 13 2C16.9 2 20.1 4.8 20.7 8.4C21.3 8.1 22 8 22.8 8C25.7 8 28 10.1 28 12.7C28 14.3 26.2 15.5 23.5 15.5Z"
              fill="#F38020"
            />
          </svg>
          <span className="text-[13px] font-extrabold tracking-[0.08em] text-slate-800">CLOUDFLARE</span>
        </span>
      ),
    },
    {
      name: 'Vercel',
      wordmark: (
        <span className="inline-flex items-center gap-2">
          <svg viewBox="0 0 24 20" fill="none" className="h-4 w-4.5 shrink-0" aria-hidden="true">
            <path d="M12 1L23 19H1L12 1Z" fill="#0F172A" />
          </svg>
          <span className="text-[15px] font-bold tracking-tight text-slate-900">Vercel</span>
        </span>
      ),
    },
    {
      name: 'Stripe',
      wordmark: (
        <span className="text-[19px] font-black tracking-tight text-[#635BFF]">stripe</span>
      ),
    },
  ],
];

export default function BrandFooter() {
  return (
    <footer className="border-t border-violet-200/80 bg-white/60 pt-12 pb-24 lg:pb-16 text-sm text-slate-600">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        {/* 1. Primary Brand + Sitemap Navigation Columns */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-3">
            <Link
              href="/"
              className="notranslate inline-flex items-center gap-2.5 transition-opacity hover:opacity-80"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-[#5b21b6] via-[#d946ef] to-[#fbbf24]">
                <svg viewBox="0 0 512 512" fill="none" className="h-5 w-5">
                  <path
                    fill="#ffffff"
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M140 124C140 112.954 148.954 104 160 104H268C321.019 104 360 137.565 360 184C360 214.12 343.39 239.47 317.88 251.42C350.69 263.74 372 292.69 372 330C372 381.915 329.915 416 272 416H160C148.954 416 140 407.046 140 396V124ZM204 162V228H260C281.539 228 296 214.569 296 195C296 175.431 281.539 162 260 162H204ZM204 282V356H268C292.301 356 308 341.673 308 319C308 296.327 292.301 282 268 282H204Z"
                  />
                </svg>
              </div>
              <span className="text-lg font-extrabold tracking-tight text-[#161224]">bomie.ai</span>
            </Link>
            <p className="max-w-sm text-xs leading-relaxed text-slate-600">
              North America&apos;s First AI Commerce OS for Local Businesses &amp; Creators—with built-in FTC compliance and 30/40/30 Stripe Escrow.
            </p>
          </div>

          <div className="space-y-3">
            <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#161224]">
              Product
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/commerce-os" className="hover:text-violet-700">
                  Commerce OS
                </Link>
              </li>
              <li>
                <Link href="/merchant" className="hover:text-violet-700">
                  For Merchants
                </Link>
              </li>
              <li>
                <Link href="/creator" className="hover:text-violet-700">
                  For Creators
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-violet-700">
                  Pricing (MVP Free)
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#161224]">
              Cities
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/stories/sf" className="hover:text-violet-700">
                  San Francisco
                </Link>
              </li>
              <li>
                <Link href="/stories/la" className="hover:text-violet-700">
                  Los Angeles
                </Link>
              </li>
              <li>
                <Link href="/stories/seattle" className="hover:text-violet-700">
                  Seattle
                </Link>
              </li>
              <li>
                <Link href="/stories/vegas" className="hover:text-violet-700">
                  Las Vegas
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#161224]">
              Company &amp; Legal
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/team" className="hover:text-violet-700">
                  Team &amp; Leadership
                </Link>
              </li>
              <li>
                <Link href="/why-bomie/stories" className="hover:text-violet-700">
                  Mission &amp; Founder
                </Link>
              </li>
              <li>
                <Link href="/why-bomie/research" className="hover:text-violet-700">
                  Bomie Research
                </Link>
              </li>
              <li>
                <Link href="/security" className="hover:text-violet-700">
                  Security &amp; Trust
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-violet-700">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-violet-700">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* 2. Balanced 2-Column Band: Industry Insights Email Capture (Left) + Technology Partners (Right) */}
        <div className="mt-12 border-t border-violet-200/70 pt-10 pb-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <FooterInsightsForm />
            </div>

            <div className="lg:col-span-7 lg:border-l lg:border-violet-200/70 lg:pl-12">
              <div className="text-center space-y-5">
                <div className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-slate-500">
                  Technology Partners
                </div>
                <div className="space-y-4">
                  {partnerRows.map((row, rowIdx) => (
                    <div
                      key={rowIdx}
                      className="flex flex-wrap items-center justify-center gap-x-8 sm:gap-x-12 gap-y-4"
                    >
                      {row.map((partner) => (
                        <div
                          key={partner.name}
                          aria-label={partner.name}
                          className="inline-flex items-center justify-center opacity-90 transition hover:opacity-100"
                        >
                          {partner.wordmark}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stripe-style Bottom Locale + Legal Entity Row */}
        <div className="border-t border-violet-200/70 pt-6 flex flex-col gap-3 text-xs">
          <div>
            <LanguageSwitcher />
          </div>
          <div className="notranslate font-medium text-slate-600">
            © 2026 BOMIES LLC.
          </div>
        </div>
      </div>
    </footer>
  );
}
