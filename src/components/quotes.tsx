"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "./motion";
import { ChevronLeft, ChevronRight } from "./icons";

const quotes = [
  {
    quote: "Tell me what happened.",
    name: "Traditional tools",
    role: "How most money apps work",
  },
  {
    quote: "Help me think before I decide.",
    name: "Antriofin",
    role: "What we are building",
  },
  {
    quote:
      "People do not pay for another dashboard. They pay for better financial awareness.",
    name: "Why pay for Antriofin",
    role: "The honest pitch",
  },
];

export function Quotes() {
  const [index, setIndex] = useState(0);
  const item = quotes[index];

  return (
    <section id="why" className="relative mt-[100px] pb-[80px] pt-5">
      <div className="page">
        <Reveal className="mx-auto flex w-full max-w-[400px] flex-col items-center gap-[6px] text-center">
          <span className="t-eyebrow">Why pay for Antriofin</span>
          <h2 className="t-h2 w-full">
            <span className="text-muted">Not another dashboard.</span>
            <br />
            Awareness instead.
          </h2>
        </Reveal>

        <Reveal className="relative mx-auto mt-[32px] w-full max-w-[500px]">
          {/* stacked cards behind */}
          <div className="absolute inset-x-0 top-[-14px] mx-auto h-[360px] w-[86%] rounded-[32px] bg-[#fbfcfb]" />
          <div className="absolute inset-x-0 top-[-6px] mx-auto h-[360px] w-[93%] rounded-[32px] bg-[#fcfdfc]" />

          <div className="relative h-[360px] overflow-hidden rounded-[32px] bg-surface px-10 py-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.44, 0, 0.56, 1] }}
                className="flex h-full flex-col items-center justify-between"
              >
                <p className="t-quote max-w-[330px] text-center text-muted">
                  {item.quote}
                </p>
                <div className="flex items-center gap-3">
                  <span className="flex h-[45px] w-[45px] items-center justify-center rounded-[14px] bg-white shadow-tile">
                    <img
                      src="/assets/antriofin-logo.png"
                      alt=""
                      className="h-[30px] w-[30px] object-contain"
                    />
                  </span>
                  <div className="flex flex-col">
                    <span className="text-[16px] font-medium leading-[1.6] tracking-[-0.04em]">
                      {item.name}
                    </span>
                    <span className="text-[14.08px] font-medium leading-[1.5] tracking-[-0.04em] text-muted">
                      {item.role}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>

        <div className="mt-[52px] flex items-center justify-center gap-3">
          <button
            type="button"
            aria-label="Previous"
            onClick={() => setIndex((i) => (i - 1 + quotes.length) % quotes.length)}
            className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-surface2 text-ink shadow-tile transition-transform duration-300 ease-[cubic-bezier(0.44,0,0.56,1)] hover:scale-105"
          >
            <ChevronLeft className="h-[11px] w-[6px]" />
          </button>
          <button
            type="button"
            aria-label="Next"
            onClick={() => setIndex((i) => (i + 1) % quotes.length)}
            className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-surface2 text-ink shadow-tile transition-transform duration-300 ease-[cubic-bezier(0.44,0,0.56,1)] hover:scale-105"
          >
            <ChevronRight className="h-[11px] w-[6px]" />
          </button>
        </div>
      </div>
    </section>
  );
}
