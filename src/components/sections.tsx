import { Reveal, TileFrame, TileReveal } from "./motion";
import {
  ConnectStepIcon,
  DecideStepIcon,
  PatternsStepIcon,
  PromptStepIcon,
} from "./icons";
import { Phone } from "./phone";
import { AlertScreen, BudgetScreen, CategoriesScreen } from "./screens";
import { ArtAwareness, ArtDecision, ArtTrigger } from "./art";

/* ---------------------------------- Challenge --------------------------------- */

export function Challenge() {
  return (
    <section className="relative mt-[120px] pt-5">
      <div className="page">
        <Reveal className="mx-auto flex w-full max-w-[400px] flex-col items-center gap-[6px] pb-[120px] text-center">
          <span className="t-eyebrow">The problem</span>
          <h2 className="t-h2-lg w-full">
            <span className="block text-muted">
              Small purchases add up, subscriptions keep renewing, and the month
              is gone.
            </span>
            <span className="block">
              Antriofin shows you the pattern while you can still change it.
            </span>
          </h2>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------- Benefits ---------------------------------- */

const benefits = [
  {
    title: "See where it goes",
    body: "Every category in one view, so the month stops being a mystery.",
  },
  {
    title: "Know what is left",
    body: "Your budget and your pace, in plain numbers, all month long.",
  },
  {
    title: "Catch the drift",
    body: "An alert when a category runs hotter than your own normal.",
  },
];

export function Benefits() {
  return (
    <section id="why-antriofin" className="relative mt-[100px] pt-5">
      <div className="page">
        <Reveal className="mx-auto flex w-full max-w-[480px] flex-col items-center gap-[6px] text-center">
          <span className="t-eyebrow">Why Antriofin</span>
          <h2 className="t-h2 w-full">
            <span className="block text-muted sm:inline">Understand.</span>{" "}
            <span className="block sm:inline">Intercept.</span>{" "}
            <span className="block sm:inline">Decide.</span>
          </h2>
        </Reveal>

        <div className="mt-[38px] grid grid-cols-1 gap-[18px] md:grid-cols-3">
          {/* card 1 */}
          <Reveal className="relative h-[420px] card min-w-0">
            <div className="flex flex-col gap-2 p-10">
              <h3 className="text-[16px] font-medium leading-[1.4] tracking-[-0.02em]">
                {benefits[0].title}
              </h3>
              <p className="t-body max-w-[281px]">{benefits[0].body}</p>
            </div>
            <div className="absolute inset-x-0 top-[141px] h-[258px] overflow-hidden">
              <Phone
                className="absolute left-1/2 top-0 h-[557px] w-[273px] -translate-x-1/2 rounded-[48px]"
              >
                <CategoriesScreen />
              </Phone>
            </div>
          </Reveal>

          {/* card 2 */}
          <Reveal delay={0.06} className="relative h-[420px] card min-w-0">
            <div className="absolute inset-x-0 top-0 h-[258px] overflow-hidden">
              <Phone
                className="absolute left-1/2 top-0 h-[557px] w-[273px] -translate-x-1/2 rounded-[48px]"
              >
                <BudgetScreen />
              </Phone>
            </div>
            <div className="absolute left-0 top-[258px] flex w-full flex-col gap-2 p-10">
              <h3 className="text-[16px] font-medium leading-[1.4] tracking-[-0.02em]">
                {benefits[1].title}
              </h3>
              <p className="t-body max-w-[281px]">{benefits[1].body}</p>
            </div>
          </Reveal>

          {/* card 3 */}
          <Reveal delay={0.12} className="relative h-[420px] card min-w-0">
            <div className="flex flex-col gap-2 p-10">
              <h3 className="text-[16px] font-medium leading-[1.4] tracking-[-0.02em]">
                {benefits[2].title}
              </h3>
              <p className="t-body max-w-[281px]">{benefits[2].body}</p>
            </div>
            <div className="absolute inset-x-0 top-[141px] h-[258px] overflow-hidden">
              <Phone
                className="absolute left-1/2 top-0 h-[557px] w-[273px] -translate-x-1/2 rounded-[48px]"
              >
                <AlertScreen />
              </Phone>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- Intelligence -------------------------------- */

const intercept = [
  {
    title: "A spending moment",
    body: "A purchase is about to happen, and Antriofin notices.",
    art: <ArtTrigger />,
  },
  {
    title: "Context, not a block",
    body: "What you have already spent in that category this month.",
    art: <ArtAwareness />,
  },
  {
    title: "Your call",
    body: "Continue, or stop and think. The decision stays yours.",
    art: <ArtDecision />,
  },
];

export function Intelligence() {
  return (
    <section id="intercept" className="relative mt-[100px] pt-5">
      <div className="page">
        <Reveal className="mx-auto flex w-full max-w-[520px] flex-col items-center gap-[6px] text-center">
          <span className="t-eyebrow">The Intercept</span>
          <h2 className="t-h2 w-full max-w-[520px] text-[clamp(21px,5.9vw,32px)]">
            <span className="block text-muted">Not just where your money went.</span>
            <span className="block">A moment to think before it goes.</span>
          </h2>
        </Reveal>

        <div className="mt-[62px] grid grid-cols-1 gap-[18px] md:grid-cols-3">
          {intercept.map((item, i) => (
            <TileReveal key={item.title} delay={i * 0.09} className="min-w-0">
              <div className="flex flex-col gap-6">
                <TileFrame>
                  <div className="aspect-square w-full">{item.art}</div>
                </TileFrame>
                <div className="flex flex-col gap-2">
                  <h3 className="text-[16px] font-medium leading-[1.4] tracking-[-0.02em]">
                    {item.title}
                  </h3>
                  <p className="t-body">{item.body}</p>
                </div>
              </div>
            </TileReveal>
          ))}
        </div>

        <Reveal className="mt-8 text-center">
          <p className="text-[14.08px] font-medium leading-[1.5] tracking-[-0.03em] text-muted">
            Intercept is a conceptual product vision, not a shipped feature. Antriofin
            does not hold, move or manage your money.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------- Steps ------------------------------------ */

const steps = [
  {
    title: "Connect",
    body: "Bring your spending into one view.",
    icon: <ConnectStepIcon className="h-[50px] w-[50px] text-brand" />,
  },
  {
    title: "See patterns",
    body: "Spot where the money actually leaks.",
    icon: <PatternsStepIcon className="h-[50px] w-[50px] text-brand" />,
  },
  {
    title: "Get prompted",
    body: "Awareness at the moment it helps.",
    icon: <PromptStepIcon className="h-[50px] w-[50px] text-brand" />,
  },
  {
    title: "Decide better",
    body: "More context, calmer choices.",
    icon: <DecideStepIcon className="h-[50px] w-[50px] text-brand" />,
  },
];

export function Steps() {
  return (
    <section id="how-it-works" className="relative mt-[100px] pt-5">
      <div className="page flex flex-col items-center gap-10">
        <Reveal className="flex w-full max-w-[500px] flex-col items-center gap-[6px] text-center">
          <span className="t-eyebrow">4 easy steps to get started</span>
          <h2 className="t-h2 w-full">
            <span className="text-muted">Four steps.</span>
            <br />
            That is it.
          </h2>
        </Reveal>

        <div className="grid w-full grid-cols-1 gap-[18px] sm:grid-cols-2 md:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06} className="card min-w-0 p-[30px]">
              <div className="flex flex-col gap-[14px]">
                {s.icon}
                <div className="flex flex-col gap-2">
                  <h3 className="text-[16px] font-medium leading-[1.4] tracking-[-0.02em]">
                    {s.title}
                  </h3>
                  <p className="t-body">{s.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div id="join" className="flex items-center gap-[10px]">
          <a
            href="https://www.antriofin.com/#beta"
            className="flex h-[50px] w-[142px] items-center justify-center rounded-[18px] bg-brand shadow-tile transition-transform duration-300 ease-[cubic-bezier(0.44,0,0.56,1)] hover:scale-[1.03]"
          >
            <span className="t-nav text-white">Join the Beta</span>
          </a>
          <a
            href="#faq"
            className="flex h-[50px] w-[168px] items-center justify-center rounded-[18px] bg-surface2 shadow-tile transition-transform duration-300 ease-[cubic-bezier(0.44,0,0.56,1)] hover:scale-[1.03]"
          >
            <span className="t-nav">Read the FAQ</span>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- Footer ------------------------------------ */

const productLinks = [
  { label: "Product", href: "#product" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Who It's For", href: "#audience" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];
const companyLinks = ["Contact", "Privacy", "Terms"];

export function Footer() {
  return (
    <footer className="mt-[120px] px-5 pb-10 pt-[100px]">
      <div className="mx-auto w-full max-w-[1160px]">
        <div className="flex flex-col gap-[60px] md:flex-row md:items-start md:justify-between">
          <div className="flex max-w-[400px] flex-col gap-[30px]">
            <div className="flex items-center gap-[10px]">
              <span className="flex h-[34px] w-[34px] items-center justify-center rounded-[12px] bg-surface">
                <img src="/assets/antriofin-logo.png" alt="" className="h-[26px] w-[26px] object-contain" />
              </span>
              <span className="text-[20px] font-semibold leading-[20px] tracking-[-0.04em]">
                Antriofin
              </span>
            </div>
            <p className="t-body">
              Connected financial awareness. An early-stage platform for seeing
              where your money goes, currently in MVP and beta.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://www.antriofin.com/"
                className="flex h-9 items-center rounded-[16px] bg-surface px-4 t-nav text-ink shadow-tile transition-transform duration-300 ease-[cubic-bezier(0.44,0,0.56,1)] hover:scale-[1.03]"
              >
                antriofin.com
              </a>
            </div>
          </div>

          <div className="flex gap-[80px]">
            <div className="flex flex-col gap-3">
              <span className="text-[16px] font-medium leading-[1.4] tracking-[-0.04em]">
                Product
              </span>
              {productLinks.map((l) => (
                <a key={l.label} href={l.href} className="t-body link-brand text-muted">
                  {l.label}
                </a>
              ))}
            </div>
            <div className="flex flex-col gap-3">
              <span className="text-[16px] font-medium leading-[1.4] tracking-[-0.04em]">
                Company
              </span>
              {companyLinks.map((l) => (
                <a key={l} href="#" className="t-body link-brand text-muted">
                  {l}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-[60px] border-t border-hairline pt-8">
          <p className="text-[14.08px] font-medium leading-[1.5] tracking-[-0.04em] text-muted">
            Antriofin © 2026. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
