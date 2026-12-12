/* The app UI that sits inside the phone frames.
   Authored on a 268px-wide canvas (see phone.tsx) so every phone on the page
   shows the same, correctly proportioned screen.
   Figures come from Antriofin's own published product demo. */

import type { ReactNode } from "react";

const SCREEN_X = "px-[15px]";

function StatusBar({ dark = false }: { dark?: boolean }) {
  const tone = dark ? "text-white" : "text-ink";
  const quiet = dark ? "opacity-60" : "opacity-45";
  return (
    <div className={`flex h-[13px] shrink-0 items-center justify-between ${tone}`}>
      <span className="text-[9.5px] font-semibold leading-none tracking-[-0.01em] tabular-nums">
        9:41
      </span>
      <div className="flex items-center gap-[4.5px]">
        <svg width="14" height="9.5" viewBox="0 0 14 9.5" aria-hidden className="block">
          <rect x="0" y="6.2" width="2.4" height="3.3" rx="0.8" fill="currentColor" />
          <rect x="3.7" y="4.3" width="2.4" height="5.2" rx="0.8" fill="currentColor" />
          <rect x="7.4" y="2.3" width="2.4" height="7.2" rx="0.8" fill="currentColor" />
          <rect x="11.1" y="0.4" width="2.4" height="9.1" rx="0.8" fill="currentColor" className={quiet} />
        </svg>
        <svg width="12.5" height="9.5" viewBox="0 0 12.5 9.5" aria-hidden className="block">
          <path
            d="M1 3.3a7.6 7.6 0 0 1 10.5 0"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M3.3 5.8a4.3 4.3 0 0 1 5.9 0"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="6.25" cy="8.3" r="1.05" fill="currentColor" />
        </svg>
        <svg width="19.5" height="9.5" viewBox="0 0 19.5 9.5" aria-hidden className="block">
          <rect x="0.4" y="0.4" width="16.4" height="8.7" rx="2.6" stroke="currentColor" strokeOpacity="0.4" strokeWidth="0.8" fill="none" />
          <rect x="1.8" y="1.8" width="11.4" height="5.9" rx="1.6" fill="currentColor" />
          <path d="M18.2 3.3v2.9a1.7 1.7 0 0 0 0-2.9z" fill="currentColor" fillOpacity="0.45" />
        </svg>
      </div>
    </div>
  );
}

function Label({
  children,
  tone = "muted",
}: {
  children: ReactNode;
  tone?: "muted" | "brand" | "white";
}) {
  const color =
    tone === "brand" ? "text-brand" : tone === "white" ? "text-white/55" : "text-muted";
  return (
    <div className={`text-[7px] font-semibold uppercase leading-[1.2] tracking-[0.13em] ${color}`}>
      {children}
    </div>
  );
}

function PlusGlyph({ className = "" }: { className?: string }) {
  return (
    <svg width="8" height="8" viewBox="0 0 8 8" aria-hidden className={`block ${className}`}>
      <path d="M4 1v6M1 4h6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function AddSpend({ label = "Add a spend" }: { label?: string }) {
  return (
    <div className="flex h-[33px] shrink-0 items-center justify-center gap-[5px] rounded-[12px] bg-brand text-[9.5px] font-semibold text-white">
      <PlusGlyph />
      {label}
    </div>
  );
}

const categories = [
  { name: "Food & Dining", amount: "₹8,420", pct: 88 },
  { name: "Shopping", amount: "₹6,300", pct: 66 },
  { name: "Entertainment", amount: "₹4,850", pct: 51 },
  { name: "Transport", amount: "₹4,150", pct: 43 },
  { name: "Streaming", amount: "₹649", pct: 9 },
];

const recent = [
  { initial: "C", name: "Cafe Nuvo", meta: "Food & Dining · Today", amount: "-₹340", out: true },
  { initial: "S", name: "Salary credit", meta: "Income · 1 Aug", amount: "+₹92,000", out: false },
  { initial: "N", name: "Netflix", meta: "Streaming · 1 Aug", amount: "-₹649", out: true },
];

function TxnList({ rows = recent }: { rows?: typeof recent }) {
  return (
    <div className="overflow-hidden rounded-[15px] bg-white shadow-tile">
      {rows.map((t, i) => (
        <div
          key={t.name}
          className={`flex items-center gap-[8px] px-[10px] py-[7px] ${
            i ? "border-t border-[#f0f2ef]" : ""
          }`}
        >
          <span className="flex h-[17px] w-[17px] shrink-0 items-center justify-center rounded-full bg-surface2 text-[7px] font-semibold text-muted">
            {t.initial}
          </span>
          <div className="min-w-0 flex-1">
            <div className="truncate text-[8.5px] font-semibold leading-[1.3] tracking-[-0.02em]">
              {t.name}
            </div>
            <div className="truncate text-[7px] font-medium leading-[1.3] text-muted">{t.meta}</div>
          </div>
          <span
            className={`shrink-0 text-[8.5px] font-semibold tabular-nums ${
              t.out ? "text-ink" : "text-brand"
            }`}
          >
            {t.amount}
          </span>
        </div>
      ))}
    </div>
  );
}

export function OverviewScreen() {
  return (
    <div className={`flex h-full w-full flex-col bg-surface pb-[13px] pt-[9px] text-ink ${SCREEN_X}`}>
      <StatusBar />

      <div className="mt-[13px] flex shrink-0 items-baseline justify-between">
        <span className="text-[12.5px] font-semibold tracking-[-0.03em]">This month</span>
        <span className="text-[8.5px] font-medium text-muted">August</span>
      </div>

      <div className="mt-[9px] shrink-0 rounded-[16px] bg-white p-[12px] shadow-tile">
        <Label>Spent so far</Label>
        <div className="mt-[3px] text-[26px] font-semibold leading-none tracking-[-0.045em] tabular-nums">
          ₹24,870
        </div>
        <div className="mt-[10px] h-[6px] w-full rounded-full bg-[#e9ede7]">
          <div className="h-full rounded-full bg-brand" style={{ width: "62%" }} />
        </div>
        <div className="mt-[8px] flex items-center justify-between gap-2">
          <span className="rounded-full bg-tint px-[7px] py-[2.5px] text-[7.5px] font-semibold text-brand">
            62% used
          </span>
          <span className="text-[8px] font-medium tabular-nums text-muted">₹15,130 left</span>
        </div>
      </div>

      <div className="mt-[8px] shrink-0 rounded-[14px] bg-tint p-[11px]">
        <Label tone="brand">Smart alert</Label>
        <p className="mt-[3px] text-[8.5px] font-medium leading-[1.45] tracking-[-0.02em]">
          Entertainment is trending higher than your usual month.
        </p>
      </div>

      <div className="mt-[10px] flex shrink-0 items-center justify-between">
        <Label>Recent</Label>
        <span className="text-[7.5px] font-semibold text-brand">See all</span>
      </div>
      <div className="mt-[5px] min-h-0">
        <TxnList rows={recent.slice(0, 2)} />
      </div>

      <div className="mt-auto pt-[10px]">
        <AddSpend />
      </div>
    </div>
  );
}

export function ProductScreen() {
  return (
    <div className={`flex h-full w-full flex-col bg-surface pb-[13px] pt-[9px] text-ink ${SCREEN_X}`}>
      <StatusBar />

      <div className="mt-[13px] flex shrink-0 items-baseline justify-between">
        <span className="text-[12.5px] font-semibold tracking-[-0.03em]">This month</span>
        <span className="text-[8.5px] font-medium text-muted">August</span>
      </div>

      <div className="mt-[9px] shrink-0 rounded-[16px] bg-white p-[12px] shadow-tile">
        <Label>Spent so far</Label>
        <div className="mt-[3px] text-[26px] font-semibold leading-none tracking-[-0.045em] tabular-nums">
          ₹24,870
        </div>
        <div className="mt-[10px] h-[6px] w-full rounded-full bg-[#e9ede7]">
          <div className="h-full rounded-full bg-brand" style={{ width: "62%" }} />
        </div>
        <div className="mt-[8px] flex items-center justify-between gap-2 text-[8px] font-medium">
          <span className="text-muted">62% of budget</span>
          <span className="tabular-nums">₹15,130 left</span>
        </div>
      </div>

      <div className="mt-[10px] flex shrink-0 items-center justify-between">
        <Label>Categories</Label>
        <span className="text-[7.5px] font-semibold text-brand">Add a spend</span>
      </div>
      <div className="mt-[5px] shrink-0 overflow-hidden rounded-[15px] bg-white p-[11px] shadow-tile">
        <div className="flex flex-col gap-[8px]">
          {categories.slice(0, 4).map((c) => (
            <div key={c.name}>
              <div className="flex items-baseline justify-between gap-2 text-[8.5px] font-medium">
                <span className="truncate">{c.name}</span>
                <span className="shrink-0 tabular-nums text-muted">{c.amount}</span>
              </div>
              <div className="mt-[4px] h-[4px] w-full rounded-full bg-[#e9ede7]">
                <div className="h-full rounded-full bg-brand/75" style={{ width: `${c.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-[9px] flex shrink-0 items-center justify-between">
        <Label>Recent</Label>
        <span className="text-[7.5px] font-semibold text-brand">See all</span>
      </div>
      <div className="mt-[5px] shrink-0">
        <TxnList rows={recent.slice(0, 2)} />
      </div>

      <div className="mt-auto pt-[10px]">
        <AddSpend />
      </div>
    </div>
  );
}

export function InterceptScreen() {
  return (
    <div className={`flex h-full w-full flex-col bg-white pb-[13px] pt-[9px] text-ink ${SCREEN_X}`}>
      <StatusBar />

      <div className="mt-[12px] flex shrink-0 items-center justify-between">
        <span className="text-[7.5px] font-semibold uppercase tracking-[0.14em] text-brand">
          Intercept
        </span>
        <span className="rounded-full bg-surface2 px-[7px] py-[2px] text-[7px] font-semibold text-muted">
          Concept
        </span>
      </div>

      <h4 className="mt-[7px] shrink-0 text-[17px] font-semibold leading-[1.14] tracking-[-0.045em]">
        Think before you spend
      </h4>

      <div className="mt-[11px] shrink-0 rounded-[17px] bg-ink p-[13px] text-white">
        <Label tone="white">You&rsquo;re about to spend</Label>
        <div className="mt-[4px] text-[25px] font-semibold leading-none tracking-[-0.045em] tabular-nums">
          ₹1,299
        </div>
        <div className="mt-[3px] text-[8.5px] font-medium text-white/60">Entertainment</div>
        <div className="mt-[11px] h-px w-full bg-white/15" />
        <div className="mt-[8px]">
          <Label tone="white">Already spent here</Label>
          <div className="mt-[4px] flex items-baseline gap-[5px]">
            <span className="text-[14px] font-semibold leading-none tracking-[-0.03em] tabular-nums">
              ₹4,850
            </span>
            <span className="text-[7.5px] font-medium leading-[1.3] text-white/50">
              this month
            </span>
          </div>
        </div>
      </div>

      <div className="mt-[10px] shrink-0 rounded-[14px] bg-surface p-[11px]">
        <div className="flex items-center justify-between">
          <Label>Entertainment</Label>
          <span className="text-[8.5px] font-semibold tabular-nums">₹4,850</span>
        </div>
        <div className="mt-[6px] h-[5px] w-full rounded-full bg-[#e9ede7]">
          <div className="h-full rounded-full bg-brand/75" style={{ width: "51%" }} />
        </div>
        <p className="mt-[6px] text-[8px] font-medium leading-[1.45] text-muted">
          This month, against your usual month.
        </p>
      </div>

      <div className="mt-auto flex flex-col gap-[6px] pt-[10px]">
        <div className="flex h-[33px] items-center justify-center rounded-[12px] bg-brand text-[9.5px] font-semibold text-white">
          Think again
        </div>
        <div className="flex h-[33px] items-center justify-center rounded-[12px] bg-surface text-[9.5px] font-semibold text-ink">
          Continue anyway
        </div>
        <p className="mt-[1px] text-center text-[6.5px] font-medium leading-[1.4] text-muted">
          Concept preview. Behaviour depends on the final MVP.
        </p>
      </div>
    </div>
  );
}

export function CategoriesScreen() {
  return (
    <div className={`flex h-full w-full flex-col bg-surface pb-[13px] pt-[9px] text-ink ${SCREEN_X}`}>
      <StatusBar />
      <div className="mt-[13px] flex shrink-0 items-baseline justify-between">
        <span className="text-[12.5px] font-semibold tracking-[-0.03em]">Categories</span>
        <span className="text-[8.5px] font-medium text-muted">August</span>
      </div>
      <div className="mt-[3px] shrink-0 text-[7.5px] font-medium text-muted">
        Where this month went
      </div>

      <div className="mt-[11px] shrink-0 rounded-[15px] bg-white p-[11px] shadow-tile">
        <div className="flex flex-col gap-[8px]">
          {categories.map((c) => (
            <div key={c.name}>
              <div className="flex items-baseline justify-between gap-2 text-[8.5px] font-medium">
                <span className="truncate">{c.name}</span>
                <span className="shrink-0 tabular-nums text-muted">{c.amount}</span>
              </div>
              <div className="mt-[4px] h-[5px] w-full rounded-full bg-[#e9ede7]">
                <div className="h-full rounded-full bg-brand" style={{ width: `${c.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-auto rounded-[13px] bg-tint p-[10px]">
        <Label tone="brand">Biggest mover</Label>
        <p className="mt-[3px] text-[8.5px] font-medium leading-[1.45]">
          Entertainment is up on your usual month.
        </p>
      </div>
    </div>
  );
}

export function BudgetScreen() {
  const r = 32;
  const c = 2 * Math.PI * r;
  return (
    <div className={`flex h-full w-full flex-col bg-surface pb-[13px] pt-[9px] text-ink ${SCREEN_X}`}>
      <StatusBar />
      <div className="mt-[13px] flex shrink-0 items-baseline justify-between">
        <span className="text-[12.5px] font-semibold tracking-[-0.03em]">Budget</span>
        <span className="text-[8.5px] font-medium text-muted">August</span>
      </div>

      <div className="mt-[9px] flex shrink-0 flex-col items-center rounded-[16px] bg-white p-[12px] shadow-tile">
        <div className="relative">
          <svg width="82" height="82" viewBox="0 0 82 82">
            <circle cx="41" cy="41" r={r} fill="none" stroke="#e9ede7" strokeWidth="7.5" />
            <circle
              cx="41"
              cy="41"
              r={r}
              fill="none"
              stroke="#225b3f"
              strokeWidth="7.5"
              strokeLinecap="round"
              strokeDasharray={`${c * 0.62} ${c}`}
              transform="rotate(-90 41 41)"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-[15px] font-semibold leading-none tracking-[-0.04em] tabular-nums">
              62%
            </span>
            <span className="mt-[2px] text-[6.5px] font-medium uppercase tracking-[0.1em] text-muted">
              used
            </span>
          </div>
        </div>
        <div className="mt-[9px]">
          <Label>Budget remaining</Label>
        </div>
        <div className="mt-[3px] text-[19px] font-semibold leading-none tracking-[-0.045em] tabular-nums">
          ₹15,130
        </div>
        <div className="mt-[4px] text-[7.5px] font-medium text-muted">of a ₹40,000 month</div>
      </div>

      <div className="mt-[8px] flex shrink-0 gap-[7px]">
        <div className="flex-1 rounded-[12px] bg-white p-[9px] shadow-tile">
          <Label>Spent</Label>
          <div className="mt-[2px] text-[10.5px] font-semibold tracking-[-0.03em] tabular-nums">
            ₹24,870
          </div>
        </div>
        <div className="flex-1 rounded-[12px] bg-white p-[9px] shadow-tile">
          <Label>Pace</Label>
          <div className="mt-[2px] text-[10.5px] font-semibold tracking-[-0.03em]">Steady</div>
        </div>
      </div>

      <div className="mt-auto rounded-[12px] bg-tint p-[9px]">
        <p className="text-[8px] font-medium leading-[1.45]">
          On this pace you finish the month with money left over.
        </p>
      </div>
    </div>
  );
}

export function AlertScreen() {
  return (
    <div className={`flex h-full w-full flex-col bg-surface pb-[13px] pt-[9px] text-ink ${SCREEN_X}`}>
      <StatusBar />
      <div className="mt-[13px] flex shrink-0 items-center justify-between">
        <span className="text-[12.5px] font-semibold tracking-[-0.03em]">Alerts</span>
        <span className="rounded-full bg-tint px-[7px] py-[2.5px] text-[7.5px] font-semibold text-brand">
          2 new
        </span>
      </div>

      <div className="mt-[10px] flex flex-col gap-[7px]">
        <div className="rounded-[14px] bg-white p-[11px] shadow-tile">
          <div className="flex items-center gap-[5px]">
            <span className="h-[5px] w-[5px] shrink-0 rounded-full bg-brand" />
            <Label tone="brand">Unusual pattern</Label>
          </div>
          <p className="mt-[4px] text-[8.5px] font-medium leading-[1.45]">
            Entertainment is trending higher than your usual month.
          </p>
        </div>

        <div className="rounded-[14px] bg-white p-[11px] shadow-tile">
          <div className="flex items-center gap-[5px]">
            <span className="h-[5px] w-[5px] shrink-0 rounded-full bg-brand/50" />
            <Label>Subscription</Label>
          </div>
          <p className="mt-[4px] text-[8.5px] font-medium leading-[1.45]">
            A streaming plan renewed this week. Eleven months running.
          </p>
        </div>

        <div className="rounded-[14px] bg-white p-[11px] shadow-tile">
          <div className="flex items-center gap-[5px]">
            <span className="h-[5px] w-[5px] shrink-0 rounded-full bg-brand/30" />
            <Label>Week ahead</Label>
          </div>
          <p className="mt-[4px] text-[8.5px] font-medium leading-[1.45]">
            Two regular payments land before the 20th.
          </p>
        </div>

        <div className="rounded-[14px] bg-white p-[11px] shadow-tile">
          <div className="flex items-center gap-[5px]">
            <span className="h-[5px] w-[5px] shrink-0 rounded-full bg-brand/20" />
            <Label>Small spends</Label>
          </div>
          <p className="mt-[4px] text-[8.5px] font-medium leading-[1.45]">
            Twelve spends under ₹200 added up to ₹1,480.
          </p>
        </div>
      </div>

      <div className="mt-auto rounded-[12px] bg-tint p-[9px]">
        <p className="text-[8px] font-medium leading-[1.45]">
          Alerts describe what changed. They never move money.
        </p>
      </div>
    </div>
  );
}
