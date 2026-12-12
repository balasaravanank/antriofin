"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { CheckDot } from "./icons";
import { Phone } from "./phone";
import { ProductScreen } from "./screens";

const free = [
  "Free during the beta",
  "Core spending awareness",
  "Basic insights",
  "Beta access",
];
const pro = [
  "Advanced insights",
  "Intercept prompts (concept)",
  "Premium features",
];

export function Pricing() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const phoneY = useTransform(scrollYProgress, [0, 1], [20, -20]);

  return (
    <section id="pricing" className="relative mt-[100px] pb-[80px] pt-5">
      <div className="page" ref={ref}>
        <div className="relative mx-auto flex w-full max-w-[1120px] flex-col gap-[18px] md:flex-row md:gap-0">
          {/* free */}
          <div className="relative z-10 flex flex-1 flex-col gap-6 rounded-[32px] bg-surface p-10 md:rounded-[40px_0_0_40px] md:p-[60px]">
            <div className="flex flex-col gap-5 md:pl-[30px]">
              <h3 className="t-h5 text-muted">Free / Beta</h3>
              <div className="flex items-end gap-[10px]">
                <span className="t-price">₹0</span>
                <span className="t-h5 pb-1 text-muted">/month</span>
              </div>
              <ul className="flex flex-col gap-2">
                {free.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <CheckDot className="h-5 w-5 text-muted" />
                    <span className="t-body">{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#join"
                className="mt-2 flex h-9 w-fit items-center rounded-[16px] bg-brand px-[18px] t-nav text-white shadow-tile transition-transform duration-300 ease-[cubic-bezier(0.44,0,0.56,1)] hover:scale-[1.03]"
              >
                Join the Beta
              </a>
            </div>
          </div>

          {/* pro */}
          <div className="relative z-10 flex flex-1 flex-col gap-6 rounded-[32px] bg-ink p-10 text-white md:rounded-[40px_40px_40px_0] md:p-[60px]">
            <div className="flex items-center justify-end gap-3">
              <span className="rounded-full bg-white/10 px-[10px] py-[4px] text-[12px] font-medium leading-[1.2] tracking-[-0.02em] text-white/70">
                Pricing after beta
              </span>
            </div>
            <div className="flex flex-col gap-5 md:pl-[168px]">
              <h3 className="t-h5 text-muted">Pro</h3>
              <div className="flex items-end gap-[10px]">
                <span className="t-price text-white">₹—</span>
                <span className="t-h5 pb-1 text-muted">/month</span>
              </div>
              <p className="text-[14.08px] font-medium leading-[1.5] tracking-[-0.03em] text-white/50">
                Finalised with early users after the beta.
              </p>
              <ul className="flex flex-col gap-2">
                {pro.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <CheckDot className="h-5 w-5 text-white/50" />
                    <span className="t-body text-white/60">{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#join"
                className="mt-2 flex h-9 w-fit items-center rounded-[16px] bg-brand px-[18px] t-nav text-white shadow-tile transition-transform duration-300 ease-[cubic-bezier(0.44,0,0.56,1)] hover:scale-[1.03]"
              >
                Join the Beta
              </a>
            </div>
          </div>

          {/* phone at the seam, full app screen, legible size */}
          <div className="pointer-events-none absolute left-1/2 top-[26px] z-20 hidden w-[262px] -translate-x-1/2 md:block">
            <motion.div style={{ y: phoneY }} className="h-[535px] w-[262px]">
              <Phone className="h-full w-full" style={{ borderRadius: 46 }}>
                <ProductScreen />
              </Phone>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
