import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Mail, ShieldCheck, Trash2, Lock } from 'lucide-react';
import { COMPANY_NAME, SUPPORT_EMAIL } from '../data/currencies';

const SECTIONS = [
  {
    title: '1. Who we are',
    body: `Splitway is a native Android group bill-splitter and travel expense tracker developed and operated by ${COMPANY_NAME}. This Privacy Policy explains in plain language what information Splitway collects, how it is protected, how advertising works, and how you can delete your account and data at any time.`,
  },
  {
    title: '2. Information we collect',
    body: 'When you sign in with Google, we receive your basic Google account identifier (UID), display name, and email address strictly to authenticate you and associate your trips with your account. We also store the trip details, traveler names, custom exchange rates, expense entries, settlement records, and immutable activity history events that you choose to create inside the app.',
  },
  {
    title: '3. Private storage & shared group trips',
    body: 'All trip data is stored in Google Cloud Firestore and protected by server-enforced security rules. Only authenticated members of a trip can read, add, edit, or manage its records. When you share a trip using its 8-character invite code, only people who explicitly join using that active code can access that shared trip — outsiders cannot browse or list trips or invite codes. Every add, edit, soft-delete, restore, and membership change is recorded in an append-only, server-timestamped History log that cannot be altered or erased by group members. Unencrypted Android cloud backups and device transfers are disabled to protect your financial records.',
  },
  {
    title: '4. Advertising & no data selling',
    body: 'We never sell, rent, or trade your personal or financial records to third parties. To keep Splitway free, the app displays ads served by Google AdMob (banner, app open, interstitial, and optional rewarded video ads). Google AdMob may process limited device identifiers and diagnostic signals in accordance with Google’s Privacy Policy. Where required by law — including applicable US state privacy regulations and EEA/UK GDPR rules — Splitway requests your consent using Google’s User Messaging Platform (UMP), and you can review or change your ad privacy choices inside Settings → Account & Privacy or in your Android device settings.',
  },
  {
    title: '5. Device permissions',
    body: 'Splitway only requests standard internet access (and the standard Android Advertising ID permission required for Google Mobile Ads). We do not request access to your camera, microphone, contacts, precise location, SMS, call logs, or photo library. Saving or sharing PDF reports uses Android’s secure FileProvider and system picker without requiring broad storage permissions.',
  },
  {
    title: '6. Children’s privacy',
    body: 'Splitway is not directed to children under the age of 13 (or the minimum applicable age in your jurisdiction), and we do not knowingly collect personal information from children.',
  },
  {
    title: '7. Data security & retention',
    body: 'All communication between the Splitway app and Firebase services is encrypted in transit over HTTPS/TLS. Data is retained only for as long as your account remains active or as necessary to preserve shared group ledgers for other remaining trip participants.',
  },
  {
    title: '8. Changes to this Privacy Policy',
    body: 'We may update this Privacy Policy periodically as Splitway evolves or legal requirements change. Updates will be reflected on this page with an updated effective date.',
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

      {/* Header card matching Android PrivacyPolicyScreen */}
      <div className="mt-6 flex items-start gap-4 rounded-3xl bg-mint p-6 sm:p-8">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-surface text-spruce shadow-soft">
          <ShieldCheck className="h-6 w-6" />
        </span>
        <div>
          <h1 className="font-display text-2xl font-bold text-spruce-deep sm:text-3xl">
            Splitway Privacy Policy
          </h1>
          <p className="mt-1 text-sm text-spruce-deep/80">
            Effective date: December 28, 2026 · Operated by {COMPANY_NAME}
          </p>
        </div>
      </div>

      {/* Sections */}
      <div className="mt-6 space-y-4">
        {SECTIONS.map((sec) => (
          <section
            key={sec.title}
            className="rounded-2xl border border-line bg-surface p-6 shadow-soft"
          >
            <h2 className="font-display text-lg font-bold text-ink">{sec.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-inkMuted sm:text-[15px]">
              {sec.body}
            </p>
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
              9. Your rights, data & account deletion
            </h2>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-inkMuted sm:text-[15px]">
            You are always in control of your data. You can permanently delete your Splitway account directly inside the app at any time:
          </p>
          <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-ink">
            <li>Open Splitway and tap your profile avatar on the <strong>Trips</strong> screen.</li>
            <li>Go to <strong>Account &amp; Privacy</strong>.</li>
            <li>Tap <strong>Delete account &amp; my data</strong> and confirm.</li>
          </ol>
          <p className="mt-3 text-sm leading-relaxed text-inkMuted">
            Deleting your account permanently removes your Firebase Authentication profile and solo trips. For shared trips that still include other members, you are removed from the group (with ownership transferred if needed) so other travelers do not lose their records. You can also soft-delete individual expenses (kept visible and restorable in History), leave any shared trip, or email us directly to request assistance with data deletion.
          </p>
        </section>

        {/* Contact Card */}
        <section className="rounded-2xl border border-line bg-surface p-6 shadow-soft">
          <div className="flex items-center gap-2">
            <Lock className="h-4 w-4 text-spruce" />
            <h2 className="font-display text-lg font-bold text-ink">
              10. Contact us
            </h2>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-inkMuted">
            If you have any questions about this Privacy Policy, your data rights, or need support with Splitway, contact us at:
          </p>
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
