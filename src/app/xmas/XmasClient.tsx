'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Calendar, CheckCircle2, Lock, ShieldCheck, Sparkles } from 'lucide-react';
import { EditorialHeader } from '../../components/EditorialChrome';
import BrandFooter from '../../components/BrandFooter';

interface HolidayWave {
  id: 'wave1' | 'wave2' | 'wave3';
  wave: string;
  dates: string;
  theme: string;
  moments: string[];
  creatorPlay: string;
  outcome: string;
}

const HOLIDAY_WAVES: HolidayWave[] = [
  {
    id: 'wave1',
    wave: 'WAVE 01 · EARLY DEC',
    dates: 'DEC 1 — DEC 15',
    theme: 'Holiday Party Buyouts, Catering & Gift Bundle Drops',
    moments: [
      'Office holiday party & group dining reservations',
      'Limited-edition holiday gift cards & seasonal retail sets',
      'Early-bird booking perks with tracked neighborhood QR codes',
    ],
    creatorPlay:
      'Match 3–5 local lifestyle and food creators within 0.5–10 miles to publish authentic venue walkthroughs and gift-guide reels before corporate calendars lock.',
    outcome: 'Fills high-ticket group bookings and early gift card revenue.',
  },
  {
    id: 'wave2',
    wave: 'WAVE 02 · CHRISTMAS PEAK',
    dates: 'DEC 16 — DEC 25',
    theme: 'Last-Minute Local Gifting & Festive Storefront Foot Traffic',
    moments: [
      'Same-week "shop local" giftable experiences & spa/salon vouchers',
      'Christmas Eve & holiday brunch specialty menu spotlights',
      'Walk-in flash QR offers targeting shoppers within 5 miles',
    ],
    creatorPlay:
      'Deploy fast-turnaround 30s Reels with automated 3-Agent FTC 16 CFR Part 255 pre-flight checks—turning last-minute neighborhood browsers into same-day walk-ins.',
    outcome: 'Captures peak December impulse spend without heavy ad waste.',
  },
  {
    id: 'wave3',
    wave: 'WAVE 03 · NEW YEAR BRIDGE',
    dates: 'DEC 26 — JAN 5',
    theme: 'New Year’s Eve Countdowns & January Resolution Momentum',
    moments: [
      'NYE countdown tables, prix-fixe menus & celebration packages',
      'New Year’s Day recovery brunch & family dining promos',
      'January wellness, beauty & fitness kick-off bundles',
    ],
    creatorPlay:
      'Roll holiday momentum straight into January—re-engaging high-performing neighborhood creators under 30/40/30 Stripe Escrow so Q1 starts at full speed.',
    outcome: 'Turns one-time holiday visitors into repeat January locals.',
  },
];

const WE_MAKE_A_CHARS = ['W', 'E', ' ', 'M', 'A', 'K', 'E', ' ', 'A'];

export default function XmasClient() {
  const [showIntro, setShowIntro] = useState(true);
  const [activeWaveId, setActiveWaveId] = useState<'wave1' | 'wave2' | 'wave3'>('wave1');
  const activeWave = HOLIDAY_WAVES.find((w) => w.id === activeWaveId) ?? HOLIDAY_WAVES[0];

  useEffect(() => {
    window.scrollTo(0, 0);
    setShowIntro(true);
    const safetyTimer = window.setTimeout(() => {
      setShowIntro(false);
    }, 4200);
    return () => window.clearTimeout(safetyTimer);
  }, []);

  return (
    <div className="min-h-screen bg-[#f7f4ff] text-[#161224] selection:bg-[#161224] selection:text-[#f7f4ff]">
      {/* Full-Screen 3s Intro Curtain */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setShowIntro(false)}
            role="button"
            tabIndex={0}
            aria-label="Enter Christmas and New Year Growth Plan"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') setShowIntro(false);
            }}
            className="fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-between overflow-hidden bg-[#f7f4ff] px-2 py-8 sm:px-5 sm:py-10 select-none"
          >
            {/* Soft Ambient Violet Aura */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_50%_50%,rgba(124,58,237,0.16),rgba(247,244,255,0))]"
            />

            <div className="relative z-10 font-mono text-[11px] font-bold uppercase tracking-[0.26em] text-[#161224]/55">
              BOMIE.AI · CHRISTMAS &amp; NEW YEAR
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="relative z-10 w-full text-center"
            >
              <div className="whitespace-nowrap text-[clamp(1.8rem,7.4vw,10.5rem)] font-black uppercase leading-[0.88] tracking-[-0.045em] text-[#161224]">
                CHRISTMAS &amp; NEW YEAR,
              </div>
              <div
                aria-label="WE MAKE A"
                className="my-2 sm:my-3 flex items-center justify-center text-[clamp(2.1rem,6.8vw,8.2rem)] font-black uppercase leading-[0.9] tracking-[-0.03em] text-[#161224]"
              >
                {WE_MAKE_A_CHARS.map((ch, idx) => {
                  const isLast = idx === WE_MAKE_A_CHARS.length - 1;
                  if (ch === ' ') {
                    return <span key={idx} className="inline-block w-[0.28em]" aria-hidden="true" />;
                  }
                  return (
                    <motion.span
                      key={idx}
                      aria-hidden="true"
                      initial={{ opacity: 0, y: 16, scale: 0.88 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{
                        delay: 0.35 + idx * 0.16,
                        duration: 0.24,
                        ease: 'easeOut',
                      }}
                      onAnimationComplete={
                        isLast
                          ? () => {
                              window.setTimeout(() => setShowIntro(false), 550);
                            }
                          : undefined
                      }
                      className="inline-block"
                    >
                      {ch}
                    </motion.span>
                  );
                })}
              </div>
              <div className="mt-1 sm:mt-2 bg-gradient-to-r from-[#161224] via-[#4c1d95] to-[#7c3aed] bg-clip-text text-[clamp(3.5rem,15.8vw,21rem)] font-black uppercase leading-[0.84] tracking-[-0.045em] text-transparent">
                DIFFERENCE
              </div>
            </motion.div>

            <div className="relative z-10 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#161224]/45">
              Click anywhere to enter
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <EditorialHeader activeNav="mission" hideNav />

      <main>
        {/* SECTION 01: Ode-Style Editorial 50/50 Split Hero */}
        <section className="mx-auto max-w-[1440px]">
          <div className="grid lg:grid-cols-2">
            {/* Left 1:1 Deep Obsidian-Violet Orbital Canvas */}
            <div className="relative aspect-square w-full overflow-hidden bg-[#1E1535] p-8 sm:p-14 flex flex-col justify-between text-[#f7f4ff]">
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 25% 75%, rgba(235, 227, 255, 0.20) 0%, rgba(30, 21, 53, 0) 58%), linear-gradient(145deg, #171029 0%, #2A1D4B 55%, #140E24 100%)',
                }}
              />
              <div
                className="pointer-events-none absolute left-[-10%] bottom-[-12%] h-[76%] w-[76%] rounded-full opacity-90 blur-[36px]"
                style={{
                  background:
                    'radial-gradient(circle at 35% 65%, #F6F2FF 0%, rgba(221, 210, 255, 0.56) 34%, rgba(30, 21, 53, 0) 70%)',
                }}
              />

              <div className="relative z-10 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-amber-200/85">
                <span>BOMIE.AI · HOLIDAY SPRINT PARTNER</span>
                <span>DEC — JAN</span>
              </div>

              <div className="relative z-10 my-auto max-w-md space-y-5">
                <div className="font-mono text-xs uppercase tracking-[0.18em] text-violet-200/80">
                  CHRISTMAS &amp; NEW YEAR PROMO ENGINE
                </div>
                <h1
                  className="text-4xl sm:text-5xl lg:text-[54px] font-medium leading-[1.08] tracking-[-0.02em] text-white"
                  style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
                >
                  Turn this holiday rush into your busiest season yet.
                </h1>
                <p className="text-sm sm:text-base leading-relaxed text-[#f7f4ff]/75">
                  Don&apos;t let big chains capture your neighborhood&apos;s December spend.
                  Launch vetted local creator reels, holiday gift bundles, and New Year’s
                  Eve offers with $0 platform fee.
                </p>
              </div>

              <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-white/55">
                <span>$0 PLATFORM FEE IN MVP</span>
                <span>30/40/30 STRIPE ESCROW</span>
              </div>
            </div>

            {/* Right Editorial Manifesto Column */}
            <div className="flex flex-col justify-center px-6 py-14 sm:px-12 lg:px-16 lg:py-20">
              <div className="mx-auto w-full max-w-lg space-y-7">
                <h2 className="text-[24px] sm:text-[28px] font-semibold leading-[1.28] tracking-[-0.015em] text-[#161224]">
                  This Christmas &amp; New Year, we make a difference for Main Street.
                </h2>

                <div className="space-y-4 text-[15px] leading-[1.7] text-[#161224]/70">
                  <p>
                    December and early January decide a local business&apos;s entire winter
                    margin—yet most storefront owners are too buried in holiday operations
                    to source creators, write briefs, or track what actually drives walk-ins.
                  </p>
                  <p>
                    With <strong className="text-[#161224]">Bomie’s Holiday Sprint Plan</strong>,
                    our AI Commerce OS matches vetted creators within 0.5–15 miles, generates
                    festive 30s scripts, enforces FTC compliance, and settles payouts via
                    30/40/30 Stripe Escrow—with <strong className="text-[#161224]">$0 platform fee</strong>.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href="/commerce-os"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#161224] px-5 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-violet-900"
                  >
                    <span>Test Live Commerce OS</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => window.dispatchEvent(new Event('open-bomie-demo'))}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-500 px-5 py-3 text-xs font-bold text-white shadow-md shadow-violet-500/20 transition hover:opacity-95 cursor-pointer"
                  >
                    <span>Join Bomie · Win This Holiday</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 02: Interactive 3-Wave Christmas & New Year Blueprint */}
        <section className="mx-auto max-w-[1440px] px-6 lg:px-10 py-20 sm:py-24 border-t border-[#161224]/10">
          <div className="max-w-2xl space-y-3">
            <div className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-violet-700">
              THE HOLIDAY PROMOTION BLUEPRINT
            </div>
            <h2
              className="text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#161224]"
              style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
            >
              Three high-converting waves from Christmas rush to New Year.
            </h2>
          </div>

          {/* Wave Switcher Tabs */}
          <div className="mt-8 flex flex-wrap gap-2">
            {HOLIDAY_WAVES.map((w) => {
              const active = w.id === activeWaveId;
              return (
                <button
                  key={w.id}
                  type="button"
                  onMouseEnter={() => setActiveWaveId(w.id)}
                  onFocus={() => setActiveWaveId(w.id)}
                  onClick={() => setActiveWaveId(w.id)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs font-bold transition cursor-pointer ${
                    active
                      ? 'border-[#161224] bg-[#161224] text-white shadow-sm'
                      : 'border-[#161224]/20 bg-white text-[#161224]/70 hover:border-[#161224]'
                  }`}
                >
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{w.wave}</span>
                </button>
              );
            })}
          </div>

          {/* Active Wave Editorial Card */}
          <div className="mt-8 grid gap-8 rounded-3xl border border-violet-200/80 bg-white p-6 sm:p-10 shadow-sm lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <div className="font-mono text-xs font-bold uppercase tracking-widest text-violet-700">
                {activeWave.wave} · {activeWave.dates}
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#161224]">
                {activeWave.theme}
              </h3>

              <div className="space-y-2.5 pt-2">
                <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Key Holiday Promotional Plays
                </div>
                <ul className="space-y-2.5">
                  {activeWave.moments.map((m) => (
                    <li key={m} className="flex items-start gap-2.5 text-sm text-[#161224]/80">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between gap-6 rounded-2xl bg-[#ECE6FC] p-6 sm:p-7">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-violet-900">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>How Bomie Executes It</span>
                </div>
                <p className="text-sm leading-relaxed text-[#161224]/80">
                  {activeWave.creatorPlay}
                </p>
              </div>

              <div className="border-t border-[#161224]/10 pt-4">
                <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Target Storefront Outcome
                </div>
                <div className="mt-1 text-sm font-bold text-[#161224]">{activeWave.outcome}</div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 03: 3 Holiday Execution Pillars */}
        <section className="mx-auto max-w-[1440px] px-6 lg:px-10 pb-24">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-violet-200/80 bg-white p-7 space-y-3">
              <Calendar className="h-6 w-6 text-violet-700" />
              <h3 className="text-lg font-extrabold text-[#161224]">1. 48-Hour Creator Launch</h3>
              <p className="text-sm leading-relaxed text-slate-600">
                Skip weeks of cold DMs. Our geo-spatial engine matches vetted neighborhood
                creators and generates ready-to-shoot festive briefs in minutes.
              </p>
            </div>
            <div className="rounded-3xl border border-violet-200/80 bg-white p-7 space-y-3">
              <ShieldCheck className="h-6 w-6 text-emerald-600" />
              <h3 className="text-lg font-extrabold text-[#161224]">2. Built-In FTC Pre-Flight Gate</h3>
              <p className="text-sm leading-relaxed text-slate-600">
                Every holiday reel passes automated FTC 16 CFR Part 255 disclosure and
                offer-accuracy checks before going live.
              </p>
            </div>
            <div className="rounded-3xl border border-violet-200/80 bg-white p-7 space-y-3">
              <Lock className="h-6 w-6 text-amber-600" />
              <h3 className="text-lg font-extrabold text-[#161224]">3. $0 Fee &amp; 30/40/30 Escrow</h3>
              <p className="text-sm leading-relaxed text-slate-600">
                Launch your Christmas &amp; New Year campaigns with $0 platform fee in MVP
                and milestone-protected Stripe Escrow tied to verified posts and QR tracking.
              </p>
            </div>
          </div>
        </section>
      </main>

      <BrandFooter />
    </div>
  );
}
