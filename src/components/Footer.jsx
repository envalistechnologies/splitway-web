import React from 'react';
import { Link } from 'react-router-dom';
import { GitFork, Mail, ShieldCheck } from 'lucide-react';
import { COMPANY_NAME, SUPPORT_EMAIL } from '../data/currencies';

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-sm">
            <Link to="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-spruce text-white">
                <GitFork className="h-5 w-5" />
              </span>
              <span className="font-display text-lg font-bold text-ink">Splitway</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-inkMuted">
              Shared travel costs, cleanly settled. Track multi-currency group expenses, split fairly four ways, verify every edit in an immutable history log, and export clean PDF reports.
            </p>
          </div>

          <div className="flex flex-col gap-6 sm:flex-row sm:gap-12">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-inkMuted">
                Product & Legal
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm font-medium text-ink">
                <li>
                  <Link to="/#features" className="hover:text-spruce transition-colors">
                    Features
                  </Link>
                </li>
                <li>
                  <Link to="/#groups" className="hover:text-spruce transition-colors">
                    Shared Groups & History
                  </Link>
                </li>
                <li>
                  <Link to="/privacy-policy" className="inline-flex items-center gap-1.5 hover:text-spruce transition-colors">
                    <ShieldCheck className="h-4 w-4 text-spruce" />
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="hover:text-spruce transition-colors">
                    Terms of Use
                  </Link>
                </li>
                <li>
                  <Link to="/privacy-policy#account-deletion" className="hover:text-spruce transition-colors">
                    Data & Account Deletion
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-inkMuted">
                Contact
              </h4>
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="mt-3 inline-flex items-center gap-2 rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm font-semibold text-spruce hover:bg-mint transition-colors"
              >
                <Mail className="h-4 w-4 shrink-0" />
                <span className="break-all">{SUPPORT_EMAIL}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-line pt-6 text-xs text-inkMuted sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.</p>
          <p>Native Android app · Group bill-splitter & travel expense tracker</p>
        </div>
      </div>
    </footer>
  );
}
