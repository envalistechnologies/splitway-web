import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { GitFork, Menu, X, ShieldCheck } from 'lucide-react';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const isPrivacy = pathname.startsWith('/privacy');

  const navItems = [
    { label: 'Features', to: '/#features' },
    { label: 'Shared Groups', to: '/#groups' },
    { label: 'Currencies', to: '/#currencies' },
    { label: 'Contact', to: '/#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-surface/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="flex items-center gap-2.5 group"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-spruce text-white shadow-soft transition-transform group-hover:scale-105">
            <GitFork className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <span className="font-display text-lg font-bold tracking-tight text-ink">
              Splitway
            </span>
            <span className="block text-[11px] font-medium text-inkMuted">
              by Envalis Technologies
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className="text-sm font-semibold text-inkMuted transition-colors hover:text-spruce"
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/privacy-policy"
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors ${
              isPrivacy
                ? 'bg-mint text-spruce-deep'
                : 'bg-surfaceVariant text-ink hover:bg-mint hover:text-spruce-deep'
            }`}
          >
            <ShieldCheck className="h-4 w-4 text-spruce" />
            Privacy Policy
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-ink md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu drawer */}
      {open && (
        <div className="border-t border-line bg-surface px-4 pb-5 pt-3 md:hidden">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold text-ink hover:bg-surfaceVariant"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/privacy-policy"
              onClick={() => setOpen(false)}
              className="mt-1 inline-flex items-center gap-2 rounded-xl bg-mint px-3 py-2.5 text-sm font-semibold text-spruce-deep"
            >
              <ShieldCheck className="h-4 w-4 text-spruce" />
              Privacy Policy
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
