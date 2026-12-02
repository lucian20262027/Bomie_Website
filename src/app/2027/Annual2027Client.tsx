'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Calendar, CheckCircle2, Lock, ShieldCheck, Sparkles } from 'lucide-react';
import { EditorialHeader } from '../../components/EditorialChrome';
import BrandFooter from '../../components/BrandFooter';

interface QuarterPlan {
  id: 'q1' | 'q2' | 'q3' | 'q4';
  quarter: string;
  months: string;
  theme: string;
  moments: string[];
  creatorPlay: string;
  outcome: string;
}

const QUARTER_PLANS: QuarterPlan[] = [
  {
    id: 'q1',
    quarter: 'Q1 · 2027',
    months: 'JAN — MAR',
    theme: 'New Year Reset, Lunar New Year & Valentine’s',
    moments: [
      'New Year wellness, fitness & resolution bundles',
      'Lunar New Year dining & family feast reels',
      'Valentine’s couples experiences & gift vouchers',
    ],
    creatorPlay:
      'Seed 3–5 neighborhood creators (2K–50K) in January to lock repeat weekday foot traffic while competitors go quiet post-holidays.',
    outcome: 'Rebuilds Q1 baseline traffic & captures early-year gift card buyers.',
  },
  {
    id: 'q2',
    quarter: 'Q2 · 2027',
    months: 'APR — JUN',
    theme: 'Spring Patio Season, Mother’s Day & Graduations',
    moments: [
      'Spring menu launches & sunlit patio dining',
      'Mother’s Day spa, floral & beauty packages',
      'Graduation group bookings & weekend brunches',
    ],
    creatorPlay:
      'Run geo-fenced 30s Reels within 0.5–10 miles with tracked QR dining/booking codes to turn local weekend browsers into reservations.',
    outcome: 'High-margin group bookings & fresh spring seasonal customer acquisition.',
  },
  {
    id: 'q3',
    quarter: 'Q3 · 2027',
    months: 'JUL — SEP',
    theme: 'Summer Foot Traffic, Festivals & Back-to-School',
    moments: [
      'Iced beverage & summer evening happy-hour drops',
      'Mid-week slow-day flash QR promos',
      'August–September Back-to-School & campus creator waves',
    ],
    creatorPlay:
      'Activate hyper-local campus & neighborhood creators with 3-Agent FTC pre-flight checks so beauty, wellness, and dining ads stay 100% compliant.',
    outcome: 'Fills Tuesday–Thursday off-peak seats without discounting your core brand.',
  },
  {
    id: 'q4',
    quarter: 'Q4 · 2027',
    months: 'OCT — DEC',
    theme: 'Halloween, Black Friday, Christmas & New Year’s Eve',
    moments: [
      'Fall seasonal menus & Halloween pop-ups',
      'Black Friday / Small Business Saturday local gift bundles',
      'December holiday party buyouts & New Year countdowns',
    ],
    creatorPlay:
      'Deploy multi-wave creator sprints backed by 30/40/30 Stripe milestone escrow—locking peak holiday demand weeks before big-box chains.',
    outcome: 'Maximum Q4 revenue capture with verifiable in-store QR attribution.',
  },
];

export default function Annual2027Client() {
  const [showIntro, setShowIntro] = useState(true);
  const [activeQuarterId, setActiveQuarterId] = useState<'q1' | 'q2' | 'q3' | 'q4'>('q1');
  const activeQuarter = QUARTER_PLANS.find((q) => q.id === activeQuarterId) ?? QUARTER_PLANS[0];

  useEffect(() => {
    window.scrollTo(0, 0);
    setShowIntro(true);
    const timer = window.setTimeout(() => {
      setShowIntro(false);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#f7f4ff] text-[#161224] selection:bg-[#161224] selection:text-[#f7f4ff]">
      {/* Full-Screen 3s Intro Curtain: 2027, LET'S WIN */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setShowIntro(false)}
            role="button"
            tabIndex={0}
            aria-label="Enter 2027 Annual Growth Plan"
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
              BOMIE.AI · 2027
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="relative z-10 w-full text-center"
            >
              <div className="text-[clamp(4.8rem,23vw,21rem)] font-black leading-[0.86] tracking-[-0.05em] text-[#161224]">
                2027,
              </div>
              <div className="mt-4 sm:mt-7 bg-gradient-to-r from-[#161224] via-[#4c1d95] to-[#7c3aed] bg-clip-text text-[clamp(3.75rem,19.4vw,21rem)] font-black leading-[0.86] tracking-[-0.045em] text-transparent">
                LET&apos;S WIN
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
                <span>BOMIE.AI · 2027 ANNUAL PARTNER</span>
                <span>JAN — DEC</span>
              </div>

              <div className="relative z-10 my-auto max-w-md space-y-5">
                <div className="font-mono text-xs uppercase tracking-[0.18em] text-violet-200/80">
                  FULL-YEAR PROMO &amp; CREATOR CALENDAR
                </div>
                <h1
                  className="text-4xl sm:text-5xl lg:text-[54px] font-medium leading-[1.08] tracking-[-0.02em] text-white"
                  style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
                >
                  Make 2027 the year your neighborhood knows you by name.
                </h1>
                <p className="text-sm sm:text-base leading-relaxed text-[#f7f4ff]/75">
                  Stop scrambling two days before every holiday. We co-plan and execute your entire
                  12-month local creator and promotional calendar—from January reset to December peaks.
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
                  Why small businesses win when they plan the full year—not one post at a time.
                </h2>

                <div className="space-y-4 text-[15px] leading-[1.7] text-[#161224]/70">
                  <p>
                    Most local restaurants, cafes, med-spas, and boutiques lose their biggest
                    seasonal revenue simply because they are too busy serving customers to plan
                    creator campaigns three weeks ahead.
                  </p>
                  <p>
                    With <strong className="text-[#161224]">Bomie’s 2027 Annual Growth Plan</strong>,
                    our AI Commerce OS + dedicated onboarding team map out every major holiday,
                    local festival, and slow weekday window across all four quarters—matching vetted
                    neighborhood creators within 0.5–15 miles before demand spikes.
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
                    <span>Join Bomie · Win 2027</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 02: Interactive Q1–Q4 2027 Blueprint */}
        <section className="mx-auto max-w-[1440px] px-6 lg:px-10 py-20 sm:py-24 border-t border-[#161224]/10">
          <div className="max-w-2xl space-y-3">
            <div className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-violet-700">
              THE 2027 SEASONAL BLUEPRINT
            </div>
            <h2
              className="text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#161224]"
              style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
            >
              Four quarters of orchestrated neighborhood momentum.
            </h2>
          </div>

          {/* Quarter Switcher Tabs */}
          <div className="mt-8 flex flex-wrap gap-2">
            {QUARTER_PLANS.map((q) => {
              const active = q.id === activeQuarterId;
              return (
                <button
                  key={q.id}
                  type="button"
                  onMouseEnter={() => setActiveQuarterId(q.id)}
                  onFocus={() => setActiveQuarterId(q.id)}
                  onClick={() => setActiveQuarterId(q.id)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs font-bold transition cursor-pointer ${
                    active
                      ? 'border-[#161224] bg-[#161224] text-white shadow-sm'
                      : 'border-[#161224]/20 bg-white text-[#161224]/70 hover:border-[#161224]'
                  }`}
                >
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{q.quarter}</span>
                </button>
              );
            })}
          </div>

          {/* Active Quarter Editorial Card */}
          <div className="mt-8 grid gap-8 rounded-3xl border border-violet-200/80 bg-white p-6 sm:p-10 shadow-sm lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <div className="font-mono text-xs font-bold uppercase tracking-widest text-violet-700">
                {activeQuarter.quarter} · {activeQuarter.months}
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#161224]">
                {activeQuarter.theme}
              </h3>

              <div className="space-y-2.5 pt-2">
                <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Key Promotional Windows
                </div>
                <ul className="space-y-2.5">
                  {activeQuarter.moments.map((m) => (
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
                  {activeQuarter.creatorPlay}
                </p>
              </div>

              <div className="border-t border-[#161224]/10 pt-4">
                <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Target Storefront Outcome
                </div>
                <div className="mt-1 text-sm font-bold text-[#161224]">{activeQuarter.outcome}</div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 03: 3 Deep-Partnership Pillars */}
        <section className="mx-auto max-w-[1440px] px-6 lg:px-10 pb-24">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-violet-200/80 bg-white p-7 space-y-3">
              <Calendar className="h-6 w-6 text-violet-700" />
              <h3 className="text-lg font-extrabold text-[#161224]">1. Proactive Seasonal Calendar</h3>
              <p className="text-sm leading-relaxed text-slate-600">
                We map your 2027 promos 3–4 weeks ahead of every holiday and local event—so your
                storefront owns neighborhood feeds before competitors react.
              </p>
            </div>
            <div className="rounded-3xl border border-violet-200/80 bg-white p-7 space-y-3">
              <ShieldCheck className="h-6 w-6 text-emerald-600" />
              <h3 className="text-lg font-extrabold text-[#161224]">2. Built-In FTC Pre-Flight Gate</h3>
              <p className="text-sm leading-relaxed text-slate-600">
                Every 30-second script and creator caption passes automated FTC 16 CFR Part 255
                audits and commercial audio checks before filming.
              </p>
            </div>
            <div className="rounded-3xl border border-violet-200/80 bg-white p-7 space-y-3">
              <Lock className="h-6 w-6 text-amber-600" />
              <h3 className="text-lg font-extrabold text-[#161224]">3. 30/40/30 Stripe Escrow</h3>
              <p className="text-sm leading-relaxed text-slate-600">
                Zero retainers, $0 platform fee in MVP, and milestone-protected payouts tied to
                verified posts and tracked in-store QR redemptions.
              </p>
            </div>
          </div>
        </section>
      </main>

      <BrandFooter />
    </div>
  );
}
