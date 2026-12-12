"use client";

import { motion } from "framer-motion";
import { Phone } from "./phone";
import { InterceptScreen, OverviewScreen } from "./screens";

export function Hero() {
  return (
    <section id="hero" className="relative overflow-visible pb-5 pt-[140px]">
      <div className="page flex flex-col items-center">
        <motion.div
          className="flex w-full max-w-[500px] flex-col items-center gap-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55, duration: 0.22, ease: "easeOut" }}
        >
          {/* status pill */}
          <div className="flex items-center gap-[9px] rounded-full bg-surface py-[8px] pl-[11px] pr-[13px] shadow-tile">
            <span className="relative flex h-[7px] w-[7px]">
              <span className="absolute inset-0 rounded-full bg-brand/25" />
              <span className="absolute inset-[1.5px] rounded-full bg-brand" />
            </span>
            <span className="text-[13px] font-medium leading-[1] tracking-[-0.02em]">
              MVP · Beta opening soon
            </span>
            <span className="h-[11px] w-px bg-hairline" />
            <span className="text-[13px] font-medium leading-[1] tracking-[-0.02em] text-muted">
              Free during beta
            </span>
          </div>

          <div className="flex flex-col items-center gap-[18px]">
            <h1 className="t-h1 w-full text-center [text-wrap:balance]">
              <span className="text-muted">Take control of where</span>
              <br />
              your money goes.
            </h1>
            <p className="t-body max-w-[420px] text-center">
              See where your money goes, catch the spending you did not notice,
              and get a moment to think before the next one.
            </p>
          </div>

          <div className="flex items-center gap-[10px]">
            <a
              href="#join"
              className="flex h-[50px] w-[142px] items-center justify-center rounded-[18px] bg-brand shadow-tile transition-transform duration-300 ease-[cubic-bezier(0.44,0,0.56,1)] hover:scale-[1.03]"
            >
              <span className="t-nav text-white">Join the Beta</span>
            </a>
            <a
              href="#how-it-works"
              className="flex h-[50px] w-[168px] items-center justify-center rounded-[18px] bg-surface2 shadow-tile transition-transform duration-300 ease-[cubic-bezier(0.44,0,0.56,1)] hover:scale-[1.03]"
            >
              <span className="t-nav">See How It Works</span>
            </a>
          </div>
        </motion.div>

        {/* phone cluster */}
        <motion.div
          className="relative mt-10 h-[362px] w-full md:mt-[60px] md:h-[640px]"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.35, duration: 0.38, ease: "easeOut" }}
        >
          <div className="absolute left-1/2 top-0 h-[640px] w-[700px] origin-top -translate-x-1/2 scale-[0.56] md:scale-100">
            <Phone
              className="absolute left-[279px] top-[339px] h-[601px] w-[294px] -translate-x-1/2 -translate-y-1/2 rotate-[-13deg] rounded-[48px]"
            >
              <OverviewScreen />
            </Phone>
            <Phone
              className="absolute left-[467px] top-[335px] h-[608px] w-[298px] -translate-x-1/2 -translate-y-1/2 rotate-[5deg] rounded-[48px]"
            >
              <InterceptScreen />
            </Phone>
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-[-40px] h-[320px] bg-gradient-to-b from-transparent via-white/70 to-white" />
        </motion.div>
      </div>
    </section>
  );
}
