"use client";

import { useEffect, useRef, useState } from "react";
import { Reveal, SpringReveal } from "./motion";
import { Phone } from "./phone";
import { ProductScreen } from "./screens";
import {
  BarsIcon,
  BellIcon,
  DonutIcon,
  LayersIcon,
  ListIcon,
  PauseIcon,
} from "./icons";

const left = [
  {
    title: "Spending overview",
    body: "Where this month's money has actually gone.",
    icon: <LayersIcon className="h-5 w-5" />,
    width: 175,
  },
  {
    title: "Budget remaining",
    body: "How much of the month is still yours.",
    icon: <DonutIcon className="h-5 w-5" />,
    width: 196,
  },
  {
    title: "Categories",
    body: "Food, shopping and transport, ranked.",
    icon: <BarsIcon className="h-5 w-5" />,
    width: 175,
  },
];

const right = [
  {
    title: "Smart alerts",
    body: "A nudge when a category runs above your usual.",
    icon: <BellIcon className="h-5 w-5" />,
    width: 175,
  },
  {
    title: "Recent activity",
    body: "What went out and what came in, in order.",
    icon: <ListIcon className="h-5 w-5" />,
    width: 196,
  },
  {
    title: "Intercept",
    body: "A pause before the spend. Concept for now.",
    icon: <PauseIcon className="h-5 w-5" />,
    width: 175,
  },
];

function FeatureCard({
  item,
  delay,
  from,
  offsetY,
  align,
}: {
  item: { title: string; body: string; icon: JSX.Element; width: number };
  delay: number;
  from: number;
  offsetY: number;
  align: "start" | "end";
}) {
  return (
    <SpringReveal
      delay={delay}
      x={from}
      y={offsetY}
      scale={0.7}
      className={align === "end" ? "min-w-0 self-end" : "min-w-0 self-start"}
    >
      <div
        className="card flex flex-col gap-[10px] px-[14px] py-5"
        style={{ width: item.width }}
      >
        <div className="flex h-5 w-5 items-center justify-center text-brand">
          {item.icon}
        </div>
        <div className="flex flex-col gap-[6px]">
          <h3 className="text-[16px] font-medium leading-[1.4] tracking-[-0.02em]">
            {item.title}
          </h3>
          <p className="t-body">{item.body}</p>
        </div>
      </div>
    </SpringReveal>
  );
}

const PHONE_W = 192;
const PHONE_H = 392;

export function Features() {
  // The centre phone grows to fill the height of the card columns beside it,
  // so the column never leaves dead space under the mockup.
  const rowRef = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(1);

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    const update = () => {
      if (window.innerWidth < 768) {
        setK(1);
        return;
      }
      const cards = el.querySelector("[data-feature-column]");
      const h = cards ? cards.getBoundingClientRect().height : 0;
      if (h) setK(Math.min(1.45, Math.max(1, h / PHONE_H)));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section id="product" className="relative mt-[100px] pt-5">
      <div className="page">
        <Reveal className="mx-auto flex w-full max-w-[400px] flex-col items-center gap-[6px] text-center">
          <span className="t-eyebrow">Product</span>
          <h2 className="t-h2 w-full">
            <span className="text-muted">Built for awareness.</span>
            <br />
            Not more numbers.
          </h2>
        </Reveal>

        <div
          ref={rowRef}
          className="mt-[38px] flex flex-col items-center gap-10 md:flex-row md:items-center md:justify-center md:gap-[70px]"
        >
          <div data-feature-column className="flex w-full max-w-[280px] flex-col items-end gap-[36px]">
            {left.map((item, i) => (
              <FeatureCard
                key={item.title}
                item={item}
                delay={i * 0.2}
                from={-74}
                offsetY={[34, 0, -34][i]}
                align="end"
              />
            ))}
          </div>

          <SpringReveal y={120} scale={0.6} className="shrink-0">
            <div style={{ width: PHONE_W * k, height: PHONE_H * k }}>
              <Phone className="h-full w-full" style={{ borderRadius: 48 * k }}>
                <ProductScreen />
              </Phone>
            </div>
          </SpringReveal>

          <div data-feature-column className="flex w-full max-w-[280px] flex-col items-start gap-[36px]">
            {right.map((item, i) => (
              <FeatureCard
                key={item.title}
                item={item}
                delay={0.1 + i * 0.2}
                from={74}
                offsetY={[34, 0, -34][i]}
                align="start"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
