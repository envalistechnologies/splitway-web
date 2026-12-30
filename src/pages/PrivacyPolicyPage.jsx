import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Mail, ShieldCheck, Trash2, Lock, AlertTriangle } from 'lucide-react';
import { COMPANY_NAME, SUPPORT_EMAIL } from '../data/currencies';

const EFFECTIVE_DATE = 'December 30, 2026';

const SECTIONS = [
  {
    title: '1. About Splitway & acceptance',
    body: `Splitway is a free, ad-supported Android group bill-splitter and travel expense tracker developed and operated by ${COMPANY_NAME} ("we", "us", or "our"). By installing, accessing, or using Splitway or this website, you acknowledge this Privacy Policy and the Disclaimer & Terms of Use stated below. If you do not agree, please discontinue use and uninstall the app.`,
  },
  {
    title: '2. App features covered by this policy',
    body: 'Splitway provides: (a) guest browsing of home info and live reference exchange rates without mandatory sign-in; (b) one-tap Google Sign-In via Firebase Authentication; (c) private solo trips and shared group trips joined via an 8-character invite code (with one account per email/UID duplicate protection, Owner badges, invite pause/reset, member removal, leave group, and permanent group deletion by the owner); (d) expense logging across 40 global currencies with live and custom trip exchange rates; (e) 4 split modes (Equal, Exact, Percent, Shares), balances, category spending breakdown, minimum-transfer settle-up suggestions, and payment recording; (f) append-only, server-timestamped Activity History with soft-delete and restore; (g) local multi-page A4 PDF preview, save, and share; (h) opt-in rewarded video passes (temporary 15-minute ad-free pass and watermark-free PDF export); and (i) links to other apps published by Envalis Technologies on Google Play.',
  },
  {
    title: '3. Information collected & shared (aligned with Google Play Data Safety)',
    bullets: [
      'Personal info (Collected, not sold by us): Name, email address, and Firebase Auth user ID (UID) from Google Sign-In, plus display names entered inside trips. Used strictly for authentication, account management, group membership, and preventing duplicate accounts in a group.',
      'Financial info (Collected, optional, not sold by us): User-entered expense titles, amounts, currencies, split ratios, notes, and settlement records ("Other financial info"). Used solely to calculate balances and display your trip records to authorized group members.',
      'Location — Approximate location (Collected & shared by Google AdMob): General location derived from IP address by the Google Mobile Ads SDK for analytics, advertising or marketing, and fraud prevention, security, and compliance.',
      'App info & performance — Diagnostics (Collected & shared by Google AdMob): Performance and stability signals collected by the Google Mobile Ads SDK for analytics and fraud prevention, security, and compliance.',
      'App activity — App interactions (Collected & shared by Google AdMob): Interaction signals (such as app launches, taps, and ad video views) processed by the Google Mobile Ads SDK for analytics, advertising or marketing, and fraud prevention, security, and compliance.',
      'Device or other IDs (Collected & shared by Google AdMob): Android Advertising ID (AAID) and App Set ID processed by the Google Mobile Ads SDK for analytics, advertising or marketing, and fraud prevention, security, and compliance.',
    ],
    body: 'Splitway does NOT collect precise GPS location, contacts, SMS, call logs, camera images, microphone audio, or device photo libraries.',
  },
  {
    title: '4. Permissions, local files & third-party services',
    body: 'Splitway only requests standard internet access and the Android Advertising ID permission required by Google Mobile Ads. A4 PDF reports are generated locally on your device and saved or shared using Android’s system FileProvider / share sheet without broad storage permissions. Local preferences (home currency, cached FX rates, temporary ad-free timer) are stored on-device. Third-party services integrated with Splitway operate under their own privacy policies and terms: Google Firebase (Authentication & Cloud Firestore hosted in us-central1), Google AdMob & Google User Messaging Platform (UMP), Google Play Store (for app distribution and "Our Other Apps" links), and free public exchange-rate feeds (jsDelivr @fawazahmed0/currency-api and open.er-api.com).',
  },
  {
    title: '5. Private storage, security & retention',
    body: 'All network communication uses HTTPS/TLS encryption in transit. Trip data is stored in Google Cloud Firestore under server-enforced security rules restricting reads and writes to authenticated group members. Unencrypted Android device cloud backups and device-to-device transfers are disabled. Shared group Activity History entries are append-only and cannot be edited by group members. Data is retained only while your account remains active, or inside a shared trip ledger for remaining group members until the group owner deletes the group. While we apply reasonable technical safeguards, no online service can guarantee 100% absolute security against every possible cyber incident.',
  },
  {
    title: '6. Advertising, consent & international privacy rights',
    bullets: [
      'No sale of trip data: Envalis Technologies never sells, rents, or trades your trip names, expense entries, or financial records. Advertising identifiers and related signals are handled by Google AdMob as disclosed above.',
      'India (DPDP Act, 2023 & IT Rules): We process personal data with your consent for specified app purposes and provide access, correction, erasure, and grievance redressal. You may contact our Grievance Contact at the email below.',
      'United States (CCPA/CPRA & applicable US state laws): Residents of California and other states with privacy laws may have rights to know, delete, correct, opt out of certain ad-related "sharing"/targeted advertising, and not face discrimination for exercising those rights. Manage ad choices via Google’s UMP prompt (Settings → Account & Privacy → Ad privacy choices, where applicable) or your Android device advertising settings.',
      'EEA, UK & Switzerland (GDPR & ePrivacy): We rely on contractual necessity (providing the app), legitimate interests (security and fraud prevention), and consent via Google’s UMP platform (where required for personalized ads). International processing occurs on Google Cloud infrastructure (including us-central1 in the United States) with Google’s contractual safeguards. You have rights to access, rectify, erase, restrict, object, withdraw consent, port your data, and lodge a complaint with your local supervisory authority.',
      'Other countries (including Canada, Australia, Brazil, and global users): To the extent applicable local privacy laws grant additional rights, you may exercise them directly in-app or by emailing our support contact below.',
    ],
  },
  {
    title: '7. Children’s privacy',
    body: 'Splitway is intended for adults (18 and over on Google Play) and is not directed to children under 13 (or the minimum digital consent age in your country). We do not knowingly collect personal information from children. If you believe a child has submitted personal data, please contact us so we can remove it promptly.',
  },
  {
    title: '8. Disclaimer of warranties, no liability & user responsibility',
    highlight: true,
    bullets: [
      'Provided "AS IS" and "AS AVAILABLE": Splitway is offered without warranties of any kind—express or implied—including uninterrupted availability, error-free calculations, permanent data preservation, or fitness for any particular legal, accounting, audit, or tax purpose.',
      'Not a financial, payment, banking, legal, or tax service: Splitway is strictly a manual record-keeping and splitting calculator. We do not hold, transfer, escrow, process, verify, or recover real money, and nothing in the app constitutes financial, investment, legal, or tax advice.',
      'Exchange-rate accuracy disclaimer: Live currency rates are fetched from free third-party public sources for convenience and informational reference only. They may be delayed, unavailable, cached, or different from bank, card, or cash exchange rates. Always verify critical conversions independently; you can manually override trip rates at any time.',
      'No responsibility for user entries or group disputes: You are solely responsible for the accuracy of data you enter, keeping your Google account secure, and choosing whom you share your private invite code with. Envalis Technologies is not responsible or liable for mistakes in user entries, disputes or unpaid debts between friends/roommates/travelers, unauthorized sharing of an invite code by a group member, or any member’s actions inside a shared trip.',
      'Third-party services & external links: We are not responsible for outages, changes, pricing, ad content, privacy practices, or damages caused by third-party services (including Google Firebase, Google AdMob, external FX APIs, or external apps/websites linked from Splitway).',
      'Limitation of liability & indemnity: To the maximum extent permitted by applicable law, Envalis Technologies and its developers shall not be liable for any direct, indirect, incidental, special, consequential, punitive, or financial loss, loss of data, loss of profits, or personal disputes arising out of or related to your use of (or inability to use) Splitway. You agree to indemnify and hold harmless Envalis Technologies from claims arising from your misuse of the app, violation of law, or infringement of third-party rights. Nothing in these terms excludes or limits any liability or consumer right that cannot legally be excluded under mandatory laws of your jurisdiction.',
      'Governing law: These terms are governed by the applicable laws of India, without limiting any mandatory statutory protections that apply to consumers in their country of residence.',
    ],
  },
  {
    title: '9. Changes to this policy',
    body: 'We may update this Privacy Policy and Disclaimer from time to time to reflect app updates, SDK changes, or legal requirements. Changes become effective when posted on this page with an updated effective date. Continued use of Splitway after updates constitutes acceptance of the revised policy.',
  },
];

export default function PrivacyPolicyPage() {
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
          <ShieldCheck className="h-6 w-6" />
        </span>
        <div>
          <h1 className="font-display text-2xl font-bold text-spruce-deep sm:text-3xl">
            Splitway Privacy Policy &amp; Terms Disclaimer
          </h1>
          <p className="mt-1 text-sm text-spruce-deep/80">
            Effective date: {EFFECTIVE_DATE} · Operated by {COMPANY_NAME}
          </p>
        </div>
      </div>

      {/* Sections */}
      <div className="mt-6 space-y-4">
        {SECTIONS.map((sec) => (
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

        {/* Account & Data Deletion Anchor for Google Play Data Safety */}
        <section
          id="account-deletion"
          className="scroll-mt-24 rounded-2xl border border-terracotta/30 bg-terracotta-soft/45 p-6 shadow-soft"
        >
          <div className="flex items-center gap-2.5">
            <Trash2 className="h-5 w-5 text-terracotta" />
            <h2 className="font-display text-lg font-bold text-ink">
              10. Permanent account &amp; data deletion
            </h2>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-inkMuted sm:text-[15px]">
            You can permanently delete your Splitway account directly inside the app at any time:
          </p>
          <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-ink">
            <li>Open Splitway and tap your profile avatar on the <strong>Trips</strong> screen.</li>
            <li>Go to <strong>Account &amp; Privacy</strong>.</li>
            <li>Tap <strong>Delete account &amp; my data</strong> and confirm <strong>Delete forever</strong>.</li>
          </ol>
          <p className="mt-3 text-sm leading-relaxed text-inkMuted">
            Deleting your account permanently removes your Firebase Authentication profile and all solo trips (including their expenses, history, and invite codes). For shared trips that still include other members, you are removed from the group (with ownership transferred if needed) so remaining travelers do not lose their records. Group owners can also permanently delete an entire shared group, and any member can leave a shared group or soft-delete individual expenses (kept restorable in History). Note: Google AdMob manages advertising-related data under Google’s own retention policies. For deletion assistance, email us below.
          </p>
        </section>

        {/* Contact & Grievance Officer Card */}
        <section className="rounded-2xl border border-line bg-surface p-6 shadow-soft">
          <div className="flex items-center gap-2">
            <Lock className="h-4 w-4 text-spruce" />
            <h2 className="font-display text-lg font-bold text-ink">
              11. Contact &amp; Grievance Officer (India &amp; Global)
            </h2>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-inkMuted">
            For privacy questions, data-rights requests, legal notices, grievances (including under India’s DPDP Act / IT Rules), or app support, contact {COMPANY_NAME}:
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-spruce px-5 py-3 text-sm font-bold text-white shadow-soft transition-colors hover:bg-spruce-dark"
            >
              <Mail className="h-4 w-4" />
              <span className="break-all">{SUPPORT_EMAIL}</span>
            </a>
            <Link
              to="/terms"
              className="mt-4 inline-flex items-center gap-2 rounded-xl border border-line bg-canvas px-5 py-3 text-sm font-semibold text-spruce transition-colors hover:bg-mint"
            >
              Terms of Use
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
