export function ChevronLeft({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 6 11" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <path d="M5 1L1 5.5 5 10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChevronRight({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 6 11" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <path d="M1 1l4 4.5L1 10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Plus({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <path d="M7 1v12M1 7h12" strokeLinecap="round" />
    </svg>
  );
}

export function CheckDot({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor" aria-hidden>
      <rect x="2" y="2" width="16" height="16" rx="4" opacity=".28" />
      <path d="M6.2 10.2l2.4 2.4 5-5.2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ------------------------------ feature icons ------------------------------- */

export function LayersIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M10 2.5l7 3.6-7 3.6-7-3.6 7-3.6z" strokeLinejoin="round" />
      <path d="M3 10.4l7 3.6 7-3.6M3 14.2l7 3.6 7-3.6" strokeLinejoin="round" />
    </svg>
  );
}

export function DonutIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <circle cx="10" cy="10" r="7.2" opacity=".28" />
      <path d="M10 2.8a7.2 7.2 0 016.9 5.2" strokeLinecap="round" />
      <circle cx="10" cy="10" r="2.4" fill="currentColor" stroke="none" opacity=".55" />
    </svg>
  );
}

export function BarsIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor" aria-hidden>
      <rect x="2.5" y="11" width="3.2" height="6" rx="1.2" />
      <rect x="8.4" y="7" width="3.2" height="10" rx="1.2" />
      <rect x="14.3" y="3" width="3.2" height="14" rx="1.2" />
    </svg>
  );
}

export function BellIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M5 8.4a5 5 0 0110 0c0 3.2.9 4.4 1.4 4.9H3.6c.5-.5 1.4-1.7 1.4-4.9z" strokeLinejoin="round" />
      <path d="M8.2 16.2a2 2 0 003.6 0" strokeLinecap="round" />
    </svg>
  );
}

export function ListIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M7.5 5.5h9M7.5 10h9M7.5 14.5h9" strokeLinecap="round" />
      <circle cx="3.6" cy="5.5" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="3.6" cy="10" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="3.6" cy="14.5" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function PauseIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor" aria-hidden>
      <rect x="5.4" y="4" width="3.4" height="12" rx="1.7" />
      <rect x="11.2" y="4" width="3.4" height="12" rx="1.7" />
    </svg>
  );
}

/* ------------------------------- step icons -------------------------------- */

export function ConnectStepIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 50 50" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden>
      <path d="M20.5 29.5l9-9" strokeLinecap="round" />
      <path d="M24 15.6l2.6-2.6a7.4 7.4 0 0110.4 10.4L34.4 26" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M26 34.4l-2.6 2.6a7.4 7.4 0 01-10.4-10.4L15.6 24" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PatternsStepIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 50 50" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden>
      <path d="M11 40V31M20 40V22M29 40V15M38 40V9" strokeLinecap="round" />
    </svg>
  );
}

export function PromptStepIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 50 50" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden>
      <path d="M14 24a11 11 0 0122 0c0 6.4 1.8 9.6 3 11H11c1.2-1.4 3-4.6 3-11z" strokeLinejoin="round" />
      <path d="M20 40a5.2 5.2 0 0010 0" strokeLinecap="round" />
    </svg>
  );
}

export function DecideStepIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 50 50" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden>
      <circle cx="25" cy="25" r="16" />
      <path d="M18 25.4l5 5 9.4-9.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ----------------------------- audience icons ------------------------------- */

export function BriefcaseIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <rect x="2.6" y="7.4" width="18.8" height="13" rx="3.4" />
      <path d="M8.6 7.4V6a2.4 2.4 0 012.4-2.4h2a2.4 2.4 0 012.4 2.4v1.4" strokeLinecap="round" />
      <path d="M2.6 13.4c3 1.5 6.3 2.3 9.4 2.3s6.4-.8 9.4-2.3" strokeLinecap="round" />
    </svg>
  );
}

export function CapIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M2.6 9.4L12 5l9.4 4.4L12 13.8 2.6 9.4z" strokeLinejoin="round" />
      <path d="M6.4 11.4v4.4c0 1.7 2.5 3 5.6 3s5.6-1.3 5.6-3v-4.4" strokeLinecap="round" />
      <path d="M20.6 10.2v4.6" strokeLinecap="round" />
    </svg>
  );
}

export function HouseIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M3.4 10.4L12 3.6l8.6 6.8V19a2 2 0 01-2 2H5.4a2 2 0 01-2-2v-8.6z" strokeLinejoin="round" />
      <path d="M9.4 21v-6.2h5.2V21" strokeLinecap="round" />
    </svg>
  );
}

export function BuildingIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <rect x="4" y="3.4" width="10" height="17.6" rx="2" />
      <path d="M14 9.4h4.6a1.8 1.8 0 011.8 1.8v9.8" strokeLinecap="round" />
      <path d="M7.4 7.4h3M7.4 11.4h3M7.4 15.4h3M17 13.4h.6M17 17.4h.6" strokeLinecap="round" />
    </svg>
  );
}

/* ------------------------------ brand marks -------------------------------- */

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <img
      src="/assets/antriofin-logo.png"
      alt=""
      className={className}
      style={{ objectFit: "contain" }}
    />
  );
}

export function ArrowRight({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path d="M2.5 8h11M9.5 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
