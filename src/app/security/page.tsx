import Link from 'next/link';
import {
  EditorialFooter,
  EditorialHeader,
} from '../../components/EditorialChrome';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Security, Trust & Escrow | Bomie AI',
  description:
    'How Bomie AI (BOMIES LLC) protects merchant and creator data, isolates 30/40/30 Stripe Escrow funds, and enforces FTC 16 CFR Part 255 compliance.',
};

const SECURITY_PILLARS = [
  {
    num: '01',
    title: '30/40/30 Stripe Escrow & Fund Isolation',
    body: (
      <div className="space-y-3">
        <p>
          Bomie AI never commingles merchant campaign budgets with operating funds. All
          milestone payouts are processed and held through regulated payment rails via{' '}
          <strong className="font-medium text-[#161224]">Stripe Connect &amp; Escrow</strong>:
        </p>
        <ul className="space-y-2 list-disc pl-5">
          <li>
            <strong className="font-medium text-[#161224]">30% Acceptance Lock:</strong>{' '}
            Reserved when a vetted local creator accepts the campaign brief (100%
            auto-refunded if no creator accepts within the matching window).
          </li>
          <li>
            <strong className="font-medium text-[#161224]">40% Draft Approval:</strong>{' '}
            Released only after the merchant approves the video draft and our FTC
            compliance gate passes.
          </li>
          <li>
            <strong className="font-medium text-[#161224]">30% Live Settlement:</strong>{' '}
            Settled automatically once the reel publishes with verified tracking links or
            storefront QR attribution.
          </li>
        </ul>
      </div>
    ),
  },
  {
    num: '02',
    title: 'AI Data Boundaries & Zero Public Model Training',
    body: (
      <div className="space-y-3">
        <p>
          Local merchants trust Bomie AI with sensitive storefront economics—average order
          values, slow-hour windows, and promo margins. Our AI architecture enforces strict
          tenant isolation:
        </p>
        <ul className="space-y-2 list-disc pl-5">
          <li>
            <strong className="font-medium text-[#161224]">
              No Public Foundation Model Training:
            </strong>{' '}
            Merchant financials, customer redemption metrics, and creator private analytics
            are never used to train external public LLMs.
          </li>
          <li>
            <strong className="font-medium text-[#161224]">Scoped OAuth Access:</strong>{' '}
            Creator audience geography and engagement signals are fetched strictly via
            least-privilege OAuth scopes and stored in isolated tenant records.
          </li>
        </ul>
      </div>
    ),
  },
  {
    num: '03',
    title: '3-Agent FTC 16 CFR Part 255 Compliance Gate',
    body: (
      <p>
        Every sponsored local reel passes through an automated pre-publish compliance
        pipeline before final escrow release. Our agents verify clear{' '}
        <code className="rounded bg-[#161224]/[0.06] px-1.5 py-0.5 font-mono text-xs text-[#6D28D9]">
          #ad
        </code>{' '}
        / paid-partnership disclosures, claim accuracy against the merchant&apos;s actual
        offer terms, and brand-safety guidelines—protecting small businesses from
        regulatory and reputational risk.
      </p>
    ),
  },
  {
    num: '04',
    title: 'Cloud Infrastructure, Encryption & Edge Defense',
    body: (
      <ul className="space-y-2 list-disc pl-5">
        <li>
          <strong className="font-medium text-[#161224]">Transport &amp; Storage:</strong>{' '}
          All traffic is encrypted in transit via TLS 1.3 and persisted with AES-256
          encryption at rest across Google Cloud and AWS infrastructure.
        </li>
        <li>
          <strong className="font-medium text-[#161224]">Edge &amp; Bot Protection:</strong>{' '}
          Every public intake and demo workflow is protected by Vercel Edge Network and
          Cloudflare Turnstile cryptographic verification to prevent automated abuse.
        </li>
        <li>
          <strong className="font-medium text-[#161224]">Vulnerability Reporting:</strong>{' '}
          Security disclosures and enterprise due-diligence requests are handled directly
          at{' '}
          <a
            href="mailto:lucian.wang@bomie.ai"
            className="text-[#6D28D9] underline underline-offset-4 hover:text-[#161224]"
          >
            lucian.wang@bomie.ai
          </a>
          .
        </li>
      </ul>
    ),
  },
];

export default function SecurityPage() {
  return (
    <div className="min-h-screen bg-[#f7f4ff] text-[#161224] selection:bg-[#161224] selection:text-[#f7f4ff]">
      <EditorialHeader activeNav="legal" />

      <main className="mx-auto max-w-[1440px] px-6 sm:px-10 py-16 sm:py-24">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Sticky Trust Index Anchor */}
          <div className="lg:col-span-4 lg:sticky lg:top-14 space-y-5">
            <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#161224]/60">
              <span className="h-2 w-2 rounded-full bg-[#6D28D9]" />
              <span>TRUST &amp; INFRASTRUCTURE SECURITY</span>
            </div>
            <h1 className="text-[28px] sm:text-[34px] font-medium leading-[1.2] tracking-[-0.02em] text-[#161224]">
              Security, Escrow &amp; AI Governance
            </h1>
            <p className="text-[14px] leading-[1.65] text-[#161224]/65">
              How BOMIES LLC (&ldquo;Bomie AI&rdquo;) safeguards merchant budgets, private
              AI inference data, and FTC compliance across our Commerce OS.
            </p>
            <div className="border-t border-dotted border-[#161224]/20 pt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-[#161224]/50 space-y-1">
              <div>ESCROW RAIL: STRIPE CONNECT</div>
              <div>COMPLIANCE: FTC 16 CFR PART 255</div>
              <div>ENTITY: BOMIES LLC · SAN FRANCISCO</div>
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/commerce-os"
                className="inline-flex items-center rounded-full border border-[#161224]/20 bg-white px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#161224] transition hover:border-[#6D28D9] hover:text-[#6D28D9]"
              >
                Explore Commerce OS →
              </Link>
              <Link
                href="/privacy"
                className="inline-flex items-center rounded-full border border-transparent px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#161224]/60 transition hover:text-[#161224]"
              >
                Privacy Policy
              </Link>
            </div>
          </div>

          {/* Right Dotted Security Clauses */}
          <div className="lg:col-span-7 lg:col-start-6 divide-y divide-dotted divide-[#161224]/20 border-t border-b border-dotted border-[#161224]/20">
            {SECURITY_PILLARS.map((sec) => (
              <section key={sec.num} className="py-8 space-y-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#161224]/20 bg-[#161224]/[0.04] font-mono text-[10px] text-[#161224]/65">
                    {sec.num}
                  </span>
                  <h2 className="text-[19px] font-medium tracking-[-0.01em] text-[#161224]">
                    {sec.title}
                  </h2>
                </div>
                <div className="pl-9 text-[15px] leading-[1.7] text-[#161224]/68">
                  {sec.body}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>

      <EditorialFooter />
    </div>
  );
}
