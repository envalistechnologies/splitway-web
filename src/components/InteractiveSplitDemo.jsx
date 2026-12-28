import React, { useMemo, useState } from 'react';
import { CURRENCIES } from '../data/currencies';

const MEMBERS = [
  { id: 'maya', name: 'Maya', color: '#0B6E68', shares: 2, pct: 50 },
  { id: 'leo', name: 'Leo', color: '#C94F32', shares: 1, pct: 25 },
  { id: 'arjun', name: 'Arjun', color: '#3B5BDB', shares: 1, pct: 25 },
];

const DEMO_CURRENCIES = CURRENCIES.filter((c) => ['USD', 'EUR', 'GBP', 'JPY', 'INR'].includes(c.code));

export default function InteractiveSplitDemo() {
  const [amount, setAmount] = useState(240);
  const [currencyCode, setCurrencyCode] = useState('USD');
  const [mode, setMode] = useState('EQUAL');

  const currency = DEMO_CURRENCIES.find((c) => c.code === currencyCode) || DEMO_CURRENCIES[0];

  const splits = useMemo(() => {
    const safeAmount = Math.max(0, Number(amount) || 0);
    const decimals = currencyCode === 'JPY' ? 0 : 2;
    const factor = Math.pow(10, decimals);
    const totalMinor = Math.round(safeAmount * factor);

    const weights = MEMBERS.map((m) => {
      if (mode === 'EQUAL') return 1;
      if (mode === 'SHARES') return m.shares;
      return m.pct;
    });
    const sumWeights = weights.reduce((a, b) => a + b, 0);
    const exact = weights.map((w) => totalMinor * (w / sumWeights));
    const floors = exact.map((v) => Math.floor(v));
    let remainder = totalMinor - floors.reduce((a, b) => a + b, 0);
    const ranked = exact
      .map((val, idx) => ({ idx, frac: val - floors[idx] }))
      .sort((a, b) => b.frac - a.frac);
    for (let i = 0; i < remainder; i++) {
      floors[ranked[i % ranked.length].idx] += 1;
    }

    return MEMBERS.map((m, i) => ({
      ...m,
      value: (floors[i] / factor).toLocaleString('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      }),
      ratioLabel:
        mode === 'EQUAL'
          ? '1 equal share'
          : mode === 'SHARES'
          ? `${m.shares} ${m.shares === 1 ? 'share' : 'shares'}`
          : `${m.pct}%`,
    }));
  }, [amount, currencyCode, mode]);

  return (
    <div className="rounded-3xl border border-line bg-surface p-6 shadow-card sm:p-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label className="text-xs font-bold uppercase tracking-wider text-inkMuted">
            Try a live split
          </label>
          <div className="mt-2 flex items-center gap-2 rounded-2xl border border-line bg-canvas px-4 py-2.5 focus-within:border-spruce focus-within:ring-2 focus-within:ring-mint">
            <span className="font-mono text-lg font-bold text-spruce">{currency.symbol.trim()}</span>
            <input
              type="number"
              min="0"
              step="any"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full bg-transparent font-mono text-2xl font-semibold text-ink outline-none tnum"
              aria-label="Expense amount"
            />
          </div>
        </div>

        <div className="sm:w-44">
          <label className="text-xs font-bold uppercase tracking-wider text-inkMuted">
            Currency
          </label>
          <select
            value={currencyCode}
            onChange={(e) => setCurrencyCode(e.target.value)}
            className="mt-2 w-full rounded-2xl border border-line bg-canvas px-3.5 py-3 text-sm font-semibold text-ink outline-none focus:border-spruce"
          >
            {DEMO_CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.flag} {c.code} · {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Mode segmented switch */}
      <div className="mt-5 grid grid-cols-3 gap-2 rounded-2xl bg-surfaceVariant p-1.5">
        {[
          { key: 'EQUAL', label: 'Equal' },
          { key: 'SHARES', label: 'Shares (2:1:1)' },
          { key: 'PERCENT', label: 'Percent' },
        ].map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setMode(item.key)}
            className={`rounded-xl py-2.5 text-xs font-bold transition-all sm:text-sm ${
              mode === item.key
                ? 'bg-surface text-spruce shadow-soft'
                : 'text-inkMuted hover:text-ink'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Exact Hamilton-rounded rows */}
      <div className="mt-6 space-y-3">
        {splits.map((m) => (
          <div
            key={m.id}
            className="flex items-center justify-between rounded-2xl border border-line/80 bg-canvas/70 px-4 py-3"
          >
            <div className="flex items-center gap-3">
              <span
                className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white"
                style={{ backgroundColor: m.color }}
              >
                {m.name[0]}
              </span>
              <div>
                <p className="text-sm font-semibold text-ink">{m.name}</p>
                <p className="text-xs text-inkMuted">{m.ratioLabel}</p>
              </div>
            </div>
            <span className="font-mono text-base font-bold text-ink tnum">
              {currency.symbol.trim()}
              {m.value}
            </span>
          </div>
        ))}
      </div>

      <p className="mt-4 text-center text-xs text-inkMuted">
        Smart largest-remainder rounding ensures shares always add up exactly to the bill.
      </p>
    </div>
  );
}
