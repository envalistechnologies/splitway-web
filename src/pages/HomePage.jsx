import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Check,
  Copy,
  FileText,
  Globe2,
  History,
  KeyRound,
  Lock,
  Mail,
  RefreshCw,
  RotateCcw,
  Search,
  ShieldCheck,
  Smartphone,
  Split,
  Users,
} from 'lucide-react';
import { COMPANY_NAME, CURRENCIES, SUPPORT_EMAIL } from '../data/currencies';
import InteractiveSplitDemo from '../components/InteractiveSplitDemo';

const FEATURES = [
  {
    icon: Globe2,
    tone: 'bg-amberGold-soft text-amberGold',
    title: '40 Global Currencies',
    desc: 'Log expenses in USD, EUR, GBP, JPY, INR, and 35 more currencies with country flags, instant search, and trip-level custom exchange rates.',
  },
  {
    icon: Split,
    tone: 'bg-mint text-spruce',
    title: '4 Smart Split Modes',
    desc: 'Split equally, by exact amounts, by percentage, or by weighted shares (like 2:1). Exact rounding keeps every penny balanced.',
  },
  {
    icon: Users,
    tone: 'bg-emeraldLedger-soft text-emeraldLedger',
    title: 'Shared Group Trips',
    desc: 'Invite friends with a private 8-character code so everyone in the group can log expenses, record payments, and stay synced live.',
  },
  {
    icon: History,
    tone: 'bg-terracotta-soft text-terracotta',
    title: 'Tamper-Proof History Log',
    desc: 'Every add, edit, delete, restore, and member change is server-timestamped with Before → After snapshots. Entries cannot be edited or erased.',
  },
  {
    icon: BarChart3,
    tone: 'bg-mint text-spruce',
    title: 'Balances & Minimum Transfers',
    desc: 'See a clear diverging net balance chart, spending by category, and the fewest transfers needed to square everyone up.',
  },
  {
    icon: FileText,
    tone: 'bg-amberGold-soft text-amberGold',
    title: 'Multi-Page A4 PDF Reports',
    desc: 'Preview inside the app, zoom, save, or share a polished A4 report with executive summary, multi-currency totals, transfers, and full ledger.',
  },
];

const STEPS = [
  {
    num: '01',
    title: 'Sign in securely',
    desc: 'One-tap Google Sign-In keeps your trips private and synced across sessions with zero passwords to remember.',
  },
  {
    num: '02',
    title: 'Create or join a trip',
    desc: 'Pick a cover style, base currency, and travelers — or tap "Join trip" and enter a friend’s 8-character invite code.',
  },
  {
    num: '03',
    title: 'Log & split expenses',
    desc: 'Use quick templates (Coffee, Dinner, Taxi, Hotel), pick any currency, split four ways, and track every change in History.',
  },
  {
    num: '04',
    title: 'Settle up & export PDF',
    desc: 'Follow the minimum-transfer plan, record repayments with one tap, and share a crisp multi-page PDF summary with your group.',
  },
];

const HISTORY_PREVIEW = [
  {
    action: 'Expense edited',
    color: 'bg-amberGold-soft text-amberGold',
    icon: RefreshCw,
    time: 'Today, 8:42 PM',
    summary: 'Maya edited "Izakaya Dinner" (¥8,400 → ¥9,200)',
    detail: 'Before: ¥8,400 · Equal   →   After: ¥9,200 · Shares',
  },
  {
    action: 'Expense deleted',
    color: 'bg-terracotta-soft text-terracotta',
    icon: RotateCcw,
    time: 'Today, 6:15 PM',
    summary: 'Leo deleted "Duplicate Taxi" (¥2,100)',
    detail: 'Marked deleted — visible & restorable anytime',
  },
  {
    action: 'Member joined',
    color: 'bg-emeraldLedger-soft text-emeraldLedger',
    icon: KeyRound,
    time: 'Yesterday, 11:20 AM',
    summary: 'Arjun joined the trip via invite code',
    detail: 'Verified account linked · Code: KYT7M2XP',
  },
];

export default function HomePage() {
  const [currencyQuery, setCurrencyQuery] = useState('');
  const [copied, setCopied] = useState(false);

  const filteredCurrencies = useMemo(() => {
    const q = currencyQuery.trim().toLowerCase();
    if (!q) return CURRENCIES;
    return CURRENCIES.filter(
      (c) =>
        c.code.toLowerCase().includes(q) ||
        c.name.toLowerCase().includes(q) ||
        c.symbol.toLowerCase().includes(q)
    );
  }, [currencyQuery]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SUPPORT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored cleanly
    }
  };

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-line/60 bg-surface">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-mint/60 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-amberGold-soft/50 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-canvas px-3.5 py-1.5 text-xs font-bold text-spruce">
              <Smartphone className="h-3.5 w-3.5" />
              Native Android App · {COMPANY_NAME}
            </div>

            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[54px]">
              Shared travel costs,{' '}
              <span className="text-spruce">cleanly settled.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-inkMuted sm:text-lg">
              Log group expenses across <strong className="text-ink">40 currencies</strong>, split bills four flexible ways, collaborate in shared trips with a <strong className="text-ink">tamper-proof history log</strong>, and export crisp multi-page PDF reports.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-2xl bg-spruce px-6 py-3.5 text-sm font-bold text-white shadow-soft transition-all hover:bg-spruce-dark hover:-translate-y-0.5"
              >
                Get Splitway on Android
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                to="/privacy-policy"
                className="inline-flex items-center gap-2 rounded-2xl border border-line bg-canvas px-5 py-3.5 text-sm font-bold text-ink transition-colors hover:bg-surfaceVariant"
              >
                <ShieldCheck className="h-4 w-4 text-spruce" />
                Privacy Policy
              </Link>
            </div>

            <div className="mt-8 grid max-w-md grid-cols-3 gap-3">
              {[
                { value: '40', label: 'Currencies' },
                { value: '4', label: 'Split Modes' },
                { value: 'A4 PDF', label: 'Reports' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-line bg-canvas/80 px-3.5 py-3 text-center"
                >
                  <p className="font-mono text-lg font-bold text-spruce tnum">{stat.value}</p>
                  <p className="text-xs font-medium text-inkMuted">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Visual Card Stack matching actual Android app */}
          <div className="relative lg:col-span-6">
            <div className="overflow-hidden rounded-[28px] border border-line bg-surface shadow-hero">
              <div className="relative h-56 sm:h-64">
                <img
                  src="/images/hero.jpg"
                  alt="Friends sharing coffee and travel maps overlooking the coast"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-xl bg-spruce/95 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-sm">
                  <img
                    src="/images/app-icon.jpg"
                    alt="Splitway icon"
                    className="h-5 w-5 rounded-md object-cover"
                  />
                  Splitway
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-white/75">
                      Kyoto Autumn · Shared Trip
                    </p>
                    <p className="font-display text-2xl font-bold">4 Travelers</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] font-semibold uppercase text-white/75">
                      Total Spent
                    </p>
                    <p className="font-mono text-xl font-bold tnum">$1,482.50</p>
                  </div>
                </div>
              </div>

              {/* Net Balance Hero Mirror */}
              <div className="p-5 sm:p-6">
                <div className="hero-gradient rounded-2xl p-4 text-white">
                  <div className="flex items-center justify-between text-xs text-white/80">
                    <span>Overall, others owe you</span>
                    <span className="rounded-md bg-white/15 px-2 py-0.5 font-mono font-bold">
                      USD
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-3xl font-bold tnum">$218.40</p>
                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    <div className="rounded-xl bg-white/10 px-3 py-2">
                      <p className="flex items-center gap-1.5 text-[11px] text-white/80">
                        <span className="h-2 w-2 rounded-full bg-emeraldLedger-light" />
                        Owed to you
                      </p>
                      <p className="font-mono text-sm font-bold tnum">$264.00</p>
                    </div>
                    <div className="rounded-xl bg-white/10 px-3 py-2">
                      <p className="flex items-center gap-1.5 text-[11px] text-white/80">
                        <span className="h-2 w-2 rounded-full bg-terracotta-light" />
                        You owe
                      </p>
                      <p className="font-mono text-sm font-bold tnum">$45.60</p>
                    </div>
                  </div>
                </div>

                {/* Trip cards strip */}
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="relative h-24 overflow-hidden rounded-2xl">
                    <img
                      src="/images/kyoto.jpg"
                      alt="Kyoto trip cover"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent p-3 flex flex-col justify-end text-white">
                      <span className="text-[10px] font-mono text-white/80">🇯🇵 JPY · Shared</span>
                      <span className="font-display text-sm font-bold">Kyoto</span>
                    </div>
                  </div>
                  <div className="relative h-24 overflow-hidden rounded-2xl">
                    <img
                      src="/images/lisbon.jpg"
                      alt="Lisbon trip cover"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent p-3 flex flex-col justify-end text-white">
                      <span className="text-[10px] font-mono text-white/80">🇪🇺 EUR · Active</span>
                      <span className="font-display text-sm font-bold">Lisbon</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES GRID */}
      <section id="features" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-spruce">
            Built for real group trips
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Everything you need to split fairly and stay transparent.
          </h2>
          <p className="mt-3 text-base text-inkMuted">
            Designed natively for Android with adaptive phone and tablet layouts, offline caching, and clean Material 3 polish.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="group rounded-3xl border border-line bg-surface p-6 shadow-soft transition-all hover:-translate-y-1 hover:shadow-card"
              >
                <div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${feat.tone}`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-ink">
                  {feat.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-inkMuted">
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* SHARED GROUPS & TAMPER-PROOF HISTORY SPOTLIGHT */}
      <section id="groups" className="border-y border-line bg-surface py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-mint px-3.5 py-1.5 text-xs font-bold text-spruce-deep">
              <ShieldCheck className="h-3.5 w-3.5 text-spruce" />
              Trust & Transparency
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              One shared trip. Zero secret edits.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-inkMuted">
              Share your trip’s private 8-character invite code so everyone can log and manage expenses together. Every action writes directly to an append-only, server-timestamped History log.
            </p>

            <ul className="mt-6 space-y-3.5 text-sm text-ink">
              {[
                'Invite-code gated joining — outsiders cannot view or scrape trips.',
                'Soft-delete protection — deleted expenses stay visible and restorable.',
                'Immutable audit entries — nobody (not even the owner) can alter History.',
                'Owner controls to pause/reset invite codes or manage members.',
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emeraldLedger-soft text-emeraldLedger">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-line bg-canvas p-5 shadow-card sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-mint/70 p-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-spruce">
                    Group Invite Code
                  </p>
                  <p className="mt-0.5 font-mono text-2xl font-bold tracking-[0.2em] text-spruce-deep">
                    KYT7M2XP
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-surface px-3.5 py-2 text-xs font-bold text-spruce shadow-soft">
                  <Lock className="h-3.5 w-3.5" />
                  Tamper-proof log active
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {HISTORY_PREVIEW.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.summary}
                      className="flex gap-3.5 rounded-2xl border border-line bg-surface p-4"
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${item.color}`}
                      >
                        <Icon className="h-4.5 w-4.5 h-5 w-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-bold text-ink">{item.action}</span>
                          <span className="font-mono text-[11px] text-inkMuted">{item.time}</span>
                        </div>
                        <p className="mt-1 text-sm font-semibold text-ink">{item.summary}</p>
                        <p className="mt-1 rounded-lg bg-surfaceVariant/70 px-2.5 py-1.5 font-mono text-[11px] text-inkMuted">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE SPLIT DEMO */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-wider text-spruce">
              Exact Math, Zero Disputes
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Four flexible ways to split any bill.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-inkMuted">
              Test Splitway’s rounding logic right here. Switch currencies or toggle between Equal, Shares, and Percent — the numbers always add up to the exact bill total.
            </p>
            <div className="mt-6 overflow-hidden rounded-3xl border border-line bg-surface shadow-soft">
              <img
                src="/images/travel-wallet.jpg"
                alt="Travel wallet, boarding pass, compass, and coins"
                className="h-48 w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <InteractiveSplitDemo />
          </div>
        </div>
      </section>

      {/* 40 CURRENCIES EXPLORER */}
      <section id="currencies" className="border-y border-line bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <span className="text-xs font-bold uppercase tracking-wider text-spruce">
                Global Coverage
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                40 currencies with flags & custom FX rates.
              </h2>
              <p className="mt-2 text-sm text-inkMuted sm:text-base">
                Search any currency inside the app — and override reference rates per trip whenever you want to match your card or cash exchange.
              </p>
            </div>

            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-inkMuted" />
              <input
                type="text"
                value={currencyQuery}
                onChange={(e) => setCurrencyQuery(e.target.value)}
                placeholder="Search USD, INR, Euro…"
                className="w-full rounded-2xl border border-line bg-canvas py-2.5 pl-10 pr-4 text-sm font-medium text-ink outline-none focus:border-spruce focus:ring-2 focus:ring-mint"
              />
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {filteredCurrencies.map((c) => (
              <div
                key={c.code}
                className="flex items-center gap-2.5 rounded-2xl border border-line bg-canvas/70 px-3 py-2.5 transition-colors hover:border-spruce/40 hover:bg-mint/30"
              >
                <span className="text-xl leading-none">{c.flag}</span>
                <div className="min-w-0">
                  <p className="font-mono text-xs font-bold text-ink">
                    {c.code}{' '}
                    <span className="font-normal text-spruce">{c.symbol.trim()}</span>
                  </p>
                  <p className="truncate text-[11px] text-inkMuted">{c.name}</p>
                </div>
              </div>
            ))}
          </div>
          {filteredCurrencies.length === 0 && (
            <p className="mt-6 text-center text-sm text-inkMuted">
              No currencies match "{currencyQuery}".
            </p>
          )}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-spruce">
            How It Works
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            From first receipt to final settlement in 4 steps.
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <div
              key={s.num}
              className="rounded-3xl border border-line bg-surface p-6 shadow-soft"
            >
              <span className="font-mono text-sm font-bold text-spruce bg-mint px-2.5 py-1 rounded-lg">
                {s.num}
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-inkMuted">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT SECTION — STRICTLY ONLY envalistechnologies@gmail.com */}
      <section id="contact" className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="hero-gradient relative overflow-hidden rounded-[32px] p-8 text-white shadow-hero sm:p-12">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />

          <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold">
                <Mail className="h-3.5 w-3.5" />
                Support & Inquiries
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Questions, feedback, or privacy requests?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                Reach out to {COMPANY_NAME} anytime via email for app support, feedback, or data requests.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:min-w-[300px]">
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3.5 text-sm font-bold text-spruce-deep shadow-soft transition-transform hover:-translate-y-0.5"
              >
                <Mail className="h-4 w-4 shrink-0 text-spruce" />
                <span className="break-all">{SUPPORT_EMAIL}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emeraldLedger-light" />
                    Email copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy email address
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
