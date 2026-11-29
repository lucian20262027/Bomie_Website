import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Bomie AI — Investor Pitch Deck',
  description: 'Bomie AI: The AI Commerce OS for Main Street.',
  robots: {
    index: false,
    follow: false,
  },
};

function BomieMark() {
  return (
    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-tr from-[#5b21b6] via-[#d946ef] to-[#fbbf24] shadow-md shadow-violet-500/25">
      <svg viewBox="0 0 512 512" fill="none" className="h-5 w-5">
        <path
          fill="#ffffff"
          fillRule="evenodd"
          clipRule="evenodd"
          d="M140 124C140 112.954 148.954 104 160 104H268C321.019 104 360 137.565 360 184C360 214.12 343.39 239.47 317.88 251.42C350.69 263.74 372 292.69 372 330C372 381.915 329.915 416 272 416H160C148.954 416 140 407.046 140 396V124ZM204 162V228H260C281.539 228 296 214.569 296 195C296 175.431 281.539 162 260 162H204ZM204 282V356H268C292.301 356 308 341.673 308 319C308 296.327 292.301 282 268 282H204Z"
        />
        <path
          fill="#fef08a"
          d="M396 76C399.5 103.5 412.5 116.5 440 120C412.5 123.5 399.5 136.5 396 164C392.5 136.5 379.5 123.5 352 120C379.5 116.5 392.5 103.5 396 76Z"
        />
      </svg>
    </div>
  );
}

export default function InvestorDeckPage() {
  return (
    <main className="min-h-screen bg-[#e9e4f5] px-4 py-8 sm:px-8 sm:py-12 print:bg-white print:p-0">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 print:gap-0">
        {/* Top-Left Back to Homepage Button */}
        <div className="flex items-center justify-between print:hidden">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-xl border border-violet-200/80 bg-white/90 px-4 py-2 text-xs font-semibold text-[#161224] shadow-sm transition hover:border-violet-400 hover:bg-white hover:text-violet-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* SLIDE 1 */}
        <section className="relative flex min-h-[540px] flex-col justify-between overflow-hidden rounded-3xl bg-[#f7f4ff] bg-[radial-gradient(circle_at_86%_14%,rgba(217,70,239,0.13),transparent_44%),radial-gradient(circle_at_10%_88%,rgba(124,58,237,0.12),transparent_44%)] p-6 sm:p-12 lg:p-14 text-[#161224] shadow-2xl shadow-violet-950/15 print:break-after-page print:rounded-none print:shadow-none">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/"
              className="group flex items-center gap-2.5 text-lg font-extrabold tracking-tight transition hover:opacity-85"
            >
              <BomieMark />
              <span>bomie.ai</span>
            </Link>
            <span className="rounded-full border border-violet-300/60 bg-white/85 px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-violet-800">
              01 / 03 · THE AI COMMERCE OS
            </span>
          </div>

          <div className="mx-auto my-8 max-w-4xl text-center">
            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-black leading-[1.06] tracking-tight">
              Main Street doesn&apos;t need{' '}
              <span className="bg-gradient-to-r from-violet-700 via-fuchsia-600 to-amber-500 bg-clip-text text-transparent">
                another dashboard.
              </span>
            </h1>
            <p
              className="mt-3 text-lg sm:text-2xl italic text-slate-600"
              style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
            >
              30s local creator reels → tracked storefront walk-ins.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded-2xl border border-rose-200 bg-white/75 p-6 sm:p-7">
              <div className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-rose-600">
                THE OLD WAY (95% STAY OUT)
              </div>
              <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-slate-400 line-through">
                    $3.5K
                  </div>
                  <div className="mt-1 text-xs text-slate-500">Agency / mo</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-rose-600">$50K+</div>
                  <div className="mt-1 text-xs text-slate-500">FTC Fine Risk</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-slate-400">0</div>
                  <div className="mt-1 text-xs text-slate-500">Walk-In Proof</div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-violet-400/45 bg-[#161224] p-6 sm:p-7 text-white shadow-xl">
              <div className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-amber-200">
                BOMIE AI OS
              </div>
              <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                <div>
                  <div className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-amber-200 bg-clip-text text-2xl sm:text-3xl font-black text-transparent">
                    &lt;5m
                  </div>
                  <div className="mt-1 text-xs text-slate-300">5-Mile Match</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-emerald-300">100%</div>
                  <div className="mt-1 text-xs text-slate-300">FTC Auto-Gate</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-amber-300">30·40·30</div>
                  <div className="mt-1 text-xs text-slate-300">Stripe Escrow</div>
                </div>
              </div>
            </div>
          </div>

          <Link
            href="/why-bomie/stories/founder"
            className="group mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-2xl sm:rounded-full border border-violet-200 bg-white px-5 py-3 text-xs sm:text-[13px] transition hover:border-violet-400 hover:shadow-md"
          >
            <span className="group-hover:text-violet-900">
              <strong>Lucian Wang</strong> · Solo Founder &amp; CEO
            </span>
            <span className="font-semibold text-violet-800 underline decoration-violet-300 underline-offset-4 group-hover:decoration-violet-600">
              Ex-TikTok Governance (350K+ Sellers) · Cross-Border Supply Chain · Babson MBA · MSc CS · Cambridge →
            </span>
          </Link>

          <div className="mt-6 flex items-center justify-between border-t border-violet-300/35 pt-3.5 font-mono text-[11px] text-[#161224]/60">
            <Link href="/" className="hover:text-violet-800 hover:underline">
              bomie.ai
            </Link>
            <span>INVESTOR DECK · SLIDE 1</span>
          </div>
        </section>

        {/* SLIDE 2 */}
        <section className="relative flex min-h-[540px] flex-col justify-between overflow-hidden rounded-3xl bg-[#0b0717] bg-[radial-gradient(circle_at_80%_18%,rgba(217,70,239,0.24),transparent_46%),radial-gradient(circle_at_18%_82%,rgba(91,33,182,0.30),transparent_48%)] p-6 sm:p-12 lg:p-14 text-[#f7f4ff] shadow-2xl shadow-violet-950/25 print:break-after-page print:rounded-none print:shadow-none">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/commerce-os"
              className="group flex items-center gap-2.5 text-lg font-extrabold tracking-tight transition hover:opacity-85"
            >
              <BomieMark />
              <span>bomie.ai/commerce-os</span>
            </Link>
            <span className="rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-amber-200">
              02 / 03 · PRODUCT &amp; TRACTION
            </span>
          </div>

          <div className="my-8 text-center">
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
              One Sentence In.{' '}
              <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-amber-200 bg-clip-text text-transparent">
                Walk-Ins Out.
              </span>
            </h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-violet-300/30 bg-white/5 p-5 text-center">
              <div className="font-mono text-[11px] font-bold text-violet-300">01 · PROMPT</div>
              <div className="mt-2 text-lg font-extrabold">Store Brief</div>
              <div className="mt-1 text-xs text-slate-300">1-line goal &amp; budget</div>
            </div>
            <div className="rounded-2xl border border-fuchsia-300/30 bg-white/5 p-5 text-center">
              <div className="font-mono text-[11px] font-bold text-fuchsia-300">02 · MATCH</div>
              <div className="mt-2 text-lg font-extrabold">Local 2K–50K</div>
              <div className="mt-1 text-xs text-slate-300">0.5–15 mi radius</div>
            </div>
            <div className="rounded-2xl border border-emerald-300/35 bg-white/5 p-5 text-center">
              <div className="font-mono text-[11px] font-bold text-emerald-300">03 · AUDIT</div>
              <div className="mt-2 text-lg font-extrabold">3-Agent FTC</div>
              <div className="mt-1 text-xs text-slate-300">30s script + #ad gate</div>
            </div>
            <div className="rounded-2xl border border-amber-300/45 bg-gradient-to-br from-amber-500/20 to-fuchsia-500/15 p-5 text-center">
              <div className="font-mono text-[11px] font-bold text-amber-200">04 · SETTLE</div>
              <div className="mt-2 text-lg font-extrabold">Escrow &amp; QR</div>
              <div className="mt-1 text-xs text-amber-100">0% creator fee</div>
            </div>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-3 text-center">
            <div className="border-t border-white/15 pt-4">
              <div className="text-4xl font-black text-white">200+</div>
              <div className="mt-1 text-xs text-slate-300">Interviews (100+ US · 100+ China)</div>
            </div>
            <div className="border-t border-white/15 pt-4">
              <div className="text-4xl font-black text-emerald-300">20</div>
              <div className="mt-1 text-xs text-slate-300">Active U.S. Pilot Users</div>
            </div>
            <Link
              href="/commerce-os"
              className="group border-t border-white/15 pt-4 transition hover:border-amber-300/50"
            >
              <div className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-amber-200 bg-clip-text text-4xl font-black text-transparent">
                Live
              </div>
              <div className="mt-1 text-xs text-slate-300 group-hover:text-white group-hover:underline">
                Merchant &amp; Creator OS Deployed →
              </div>
            </Link>
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-white/15 pt-3.5 font-mono text-[11px] text-white/60">
            <Link href="/" className="hover:text-white hover:underline">
              bomie.ai
            </Link>
            <span>INVESTOR DECK · SLIDE 2</span>
          </div>
        </section>

        {/* SLIDE 3 */}
        <section className="relative flex min-h-[540px] flex-col justify-between overflow-hidden rounded-3xl bg-[#f7f4ff] bg-[radial-gradient(circle_at_86%_14%,rgba(217,70,239,0.13),transparent_44%),radial-gradient(circle_at_10%_88%,rgba(124,58,237,0.12),transparent_44%)] p-6 sm:p-12 lg:p-14 text-[#161224] shadow-2xl shadow-violet-950/15 print:rounded-none print:shadow-none">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/"
              className="group flex items-center gap-2.5 text-lg font-extrabold tracking-tight transition hover:opacity-85"
            >
              <BomieMark />
              <span>bomie.ai</span>
            </Link>
            <span className="rounded-full border border-violet-300/60 bg-white/85 px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-violet-800">
              03 / 03 · MARKET &amp; MILESTONE
            </span>
          </div>

          <div className="my-8 grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-black leading-[1.1] tracking-tight">
                An{' '}
                <span className="bg-gradient-to-r from-violet-700 via-fuchsia-600 to-amber-500 bg-clip-text text-transparent">
                  $11.1B/yr
                </span>{' '}
                Main Street Wedge
              </h2>
              <div className="mt-7 space-y-4">
                <div>
                  <div className="mb-1.5 flex justify-between text-xs font-bold">
                    <span>U.S. Brick-and-Mortar Storefronts</span>
                    <span>6.2M Stores</span>
                  </div>
                  <div className="h-3.5 w-full overflow-hidden rounded-full bg-slate-200">
                    <div className="h-full w-full rounded-full bg-gradient-to-r from-violet-600 to-violet-400" />
                  </div>
                </div>
                <div>
                  <div className="mb-1.5 flex justify-between text-xs font-bold">
                    <span>Metro SAM (Top 30% × $6K/yr)</span>
                    <span className="text-fuchsia-700">$11.1B / yr</span>
                  </div>
                  <div className="h-3.5 w-full overflow-hidden rounded-full bg-slate-200">
                    <div className="h-full w-[62%] rounded-full bg-gradient-to-r from-fuchsia-600 to-fuchsia-400" />
                  </div>
                </div>
                <div>
                  <div className="mb-1.5 flex justify-between text-xs font-bold">
                    <span>
                      1% Beachhead (
                      <Link href="/stories/sf" className="underline decoration-amber-400/70 hover:text-violet-700">SF</Link>
                      {' · '}
                      <Link href="/stories/la" className="underline decoration-amber-400/70 hover:text-violet-700">LA</Link>
                      {' · '}
                      <Link href="/stories/seattle" className="underline decoration-amber-400/70 hover:text-violet-700">SEA</Link>
                      {' · '}
                      <Link href="/stories/vegas" className="underline decoration-amber-400/70 hover:text-violet-700">Vegas</Link>
                      )
                    </span>
                    <span className="text-amber-600">$111M GMV</span>
                  </div>
                  <div className="h-3.5 w-full overflow-hidden rounded-full bg-slate-200">
                    <div className="h-full w-[28%] rounded-full bg-gradient-to-r from-amber-500 to-amber-400" />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 rounded-3xl bg-gradient-to-br from-[#161224] via-[#3b0764] to-[#5b21b6] p-8 text-white shadow-2xl">
              <div className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-amber-200">
                NEXT 12-WEEK MILESTONE
              </div>
              <div className="text-3xl sm:text-4xl font-black leading-tight">
                20 → 500+{' '}
                <span
                  className="italic font-semibold text-fuchsia-200"
                  style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
                >
                  paying storefronts
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold">
                  ✓ 0%-Fee Creator Supply
                </span>
                <span className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold">
                  ✓ Multimodal FTC Gate
                </span>
                <span className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold">
                  ✓ Stripe Escrow Moat
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-3 border-t border-white/15 pt-3.5 font-mono text-xs text-violet-200">
                <a href="mailto:lucian.wang@bomie.ai" className="hover:text-white hover:underline">
                  lucian.wang@bomie.ai
                </a>
                <span>·</span>
                <Link href="/" className="hover:text-white hover:underline">
                  bomie.ai
                </Link>
                <span>·</span>
                <Link href="/team" className="hover:text-white hover:underline">
                  Team &amp; Leadership
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-violet-300/35 pt-3.5 font-mono text-[11px] text-[#161224]/60">
            <Link href="/" className="hover:text-violet-800 hover:underline">
              bomie.ai
            </Link>
            <span>INVESTOR DECK · SLIDE 3</span>
          </div>
        </section>
      </div>
    </main>
  );
}
