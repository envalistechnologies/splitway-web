import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FileText, Mail, ShieldCheck, AlertTriangle } from 'lucide-react';
import { COMPANY_NAME, SUPPORT_EMAIL } from '../data/currencies';

const EFFECTIVE_DATE = 'December 30, 2026';

const TERMS_SECTIONS = [
  {
    title: '1. Good-faith purpose & acceptance',
    body: `Splitway is created and maintained in good faith by ${COMPANY_NAME} solely as a helpful, free, ad-supported utility to organize shared trip and group expenses. We have no intention to harm, mislead, discriminate against, offend, or infringe upon any user or third party. By downloading, accessing, or using Splitway or this website, you agree to these Terms of Use and our Privacy Policy.`,
  },
  {
    title: '2. What Splitway is (and is not)',
    body: 'Splitway is strictly a manual expense-tracking, splitting calculator, and PDF-report tool. It is NOT a bank, payment processor, money-transfer service, wallet, lender, investment advisor, legal advisor, or tax/accounting platform. Splitway never holds, transfers, escrows, verifies, or guarantees real money between users.',
  },
  {
    title: '3. User responsibility & acceptable use',
    bullets: [
      'You are solely responsible for the accuracy, legality, and completeness of every trip name, traveler name, expense, currency rate, split, note, and payment entry you add.',
      'You are solely responsible for keeping your Google account secure and for choosing whom you share your private 8-character group invite code with.',
      'You agree not to misuse Splitway for illegal activity, fraud, harassment, spam, or attempts to bypass security rules, disrupt cloud services, reverse-engineer the app, or interfere with advertising.',
      'Group owners are responsible for managing invite codes (including pausing/resetting codes) and group membership. All edits, soft-deletes, restores, and membership events are logged in the group Activity History.',
    ],
  },
  {
    title: '4. Exchange rates & calculation disclaimer',
    body: 'Live reference exchange rates are fetched from free public third-party sources (such as jsDelivr @fawazahmed0/currency-api and open.er-api.com) strictly for convenience and informational reference. Rates may be delayed, cached, temporarily unavailable, or different from bank, credit-card, or cash-exchange rates. Always verify important financial amounts independently before making real-world payments; you may override any trip rate manually.',
  },
  {
    title: '5. Provided "AS IS" — No responsibility or warranties',
    highlight: true,
    body: `To the fullest extent permitted by applicable law, Splitway and all related services are provided "AS IS" and "AS AVAILABLE" without any warranties of any kind (express or implied), including uninterrupted uptime, zero bugs, absolute data permanence, or fitness for any particular legal, accounting, audit, or tax purpose. ${COMPANY_NAME} assumes no responsibility for user-entered mistakes, disagreements or unpaid debts between friends/roommates/travelers, unauthorized sharing of invite codes by group members, loss of local PDF exports, or issues/outages caused by third-party services (including Google Firebase, Google AdMob, Google Play, or external exchange-rate APIs).`,
  },
  {
    title: '6. Limitation of liability & indemnification',
    highlight: true,
    body: `To the maximum extent permitted by applicable law, ${COMPANY_NAME} and its developers, contributors, and affiliates shall not be liable for any direct, indirect, incidental, special, consequential, exemplary, punitive, or financial loss, data loss, lost profits, or personal disputes arising out of or relating to your use of (or inability to use) Splitway—even if advised of the possibility of such damages. You agree to indemnify and hold harmless ${COMPANY_NAME} from any third-party claims, losses, or expenses resulting from your misuse of the app, inaccurate entries, violation of law, or infringement of third-party rights. Nothing in these Terms excludes or limits any right or liability that cannot legally be waived under mandatory laws applicable in your country.`,
  },
  {
    title: '7. Informal resolution first (before any formal claim)',
    body: `If you ever experience a bug, concern, misunderstanding, or dispute related to Splitway, you agree to first contact us in good faith at ${SUPPORT_EMAIL} with details of the issue and allow a reasonable opportunity (at least 30 days) for us to review and resolve it amicably before initiating any formal complaint or legal proceeding, where permitted by applicable law.`,
  },
  {
    title: '8. Third-party services, ads & external links',
    body: 'Splitway displays ads served by Google AdMob (with consent managed via Google UMP where required) and includes external links to Google Play listings for other Envalis Technologies apps. Third-party platforms, ads, websites, and APIs operate under their own separate terms and privacy policies.',
  },
  {
    title: '9. Account deletion, suspension & updates',
    body: 'You may stop using Splitway and permanently delete your account and solo trips at any time inside the app (Trips → Profile Avatar → Account & Privacy → Delete account & my data → Delete forever). We may modify, suspend, or discontinue features or update these Terms as the app evolves or laws change; continued use after updates indicates acceptance.',
  },
  {
    title: '10. Governing law',
    body: 'These Terms are governed by the applicable laws of India, without limiting any mandatory statutory consumer protections that apply in your country of residence.',
  },
];

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 md:py-16">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-spruce hover:text-spruce-dark transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Splitway home
      </Link>

      {/* Header card */}
      <div className="mt-6 flex items-start gap-4 rounded-3xl bg-mint p-6 sm:p-8">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-surface text-spruce shadow-soft">
          <FileText className="h-6 w-6" />
        </span>
        <div>
          <h1 className="font-display text-2xl font-bold text-spruce-deep sm:text-3xl">
            Splitway Terms of Use
          </h1>
          <p className="mt-1 text-sm text-spruce-deep/80">
            Effective date: {EFFECTIVE_DATE} · Operated by {COMPANY_NAME}
          </p>
        </div>
      </div>

      {/* Sections */}
      <div className="mt-6 space-y-4">
        {TERMS_SECTIONS.map((sec) => (
          <section
            key={sec.title}
            className={`rounded-2xl border p-6 shadow-soft ${
              sec.highlight
                ? 'border-amber/40 bg-amber/5'
                : 'border-line bg-surface'
            }`}
          >
            <div className="flex items-center gap-2">
              {sec.highlight && (
                <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600" />
              )}
              <h2 className="font-display text-lg font-bold text-ink">{sec.title}</h2>
            </div>
            {sec.body && (
              <p className="mt-2 text-sm leading-relaxed text-inkMuted sm:text-[15px]">
                {sec.body}
              </p>
            )}
            {sec.bullets && (
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-inkMuted sm:text-[15px]">
                {sec.bullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        {/* Related Privacy Policy & Contact */}
        <section className="rounded-2xl border border-line bg-surface p-6 shadow-soft">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-lg font-bold text-ink">
                11. Contact &amp; Related Policy
              </h2>
              <p className="mt-1 text-sm text-inkMuted">
                Questions, feedback, or notices? Reach us directly anytime.
              </p>
            </div>
            <Link
              to="/privacy-policy"
              className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-canvas px-4 py-2.5 text-sm font-semibold text-spruce hover:bg-mint transition-colors"
            >
              <ShieldCheck className="h-4 w-4" />
              Privacy Policy
            </Link>
          </div>
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-spruce px-5 py-3 text-sm font-bold text-white shadow-soft transition-colors hover:bg-spruce-dark"
          >
            <Mail className="h-4 w-4" />
            <span className="break-all">{SUPPORT_EMAIL}</span>
          </a>
        </section>
      </div>
    </div>
  );
}
