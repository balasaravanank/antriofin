"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "./motion";
import { Plus } from "./icons";

const faqs = [
  {
    q: "What is Antriofin?",
    a: "A financial awareness tool. It shows where your money goes and gives you a moment to think before you spend.",
  },
  {
    q: "Who is it for?",
    a: "Young professionals, students, families and organisations who want clearer spending habits.",
  },
  {
    q: "How does it help with spending?",
    a: "It shows the pattern, catches spending you would not have noticed, and prompts awareness before a decision rather than only after it.",
  },
  {
    q: "What is Intercept?",
    a: "A moment of awareness before you spend. It is part of the product vision and a concept for now, not a shipped feature.",
  },
  {
    q: "Is Antriofin a bank?",
    a: "No. Antriofin does not hold, move or manage your money. It reads the picture and explains it.",
  },
  {
    q: "How much will it cost?",
    a: "The beta is free. Pricing is finalised after the beta, together with early users.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="relative mt-[100px] pt-5">
      <div className="page">
        <Reveal className="mx-auto flex w-full max-w-[500px] flex-col items-center gap-[6px] text-center">
          <span className="t-eyebrow">FAQ</span>
          <h2 className="t-h2 w-full">
            <span className="text-muted">Questions?</span>
            <br />
            Here are the answers.
          </h2>
        </Reveal>

        <div className="mx-auto mt-[32px] flex w-full max-w-[600px] flex-col gap-1">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={item.q} delay={i * 0.04}>
                <div className="rounded-[24px] bg-surface">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left"
                  >
                    <span className="text-[16px] font-medium leading-[1.4] tracking-[-0.02em]">
                      {item.q}
                    </span>
                    <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-surface opacity-30">
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.3, ease: [0.44, 0, 0.56, 1] }}
                        className="flex"
                      >
                        <Plus className="h-[14px] w-[14px]" />
                      </motion.span>
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.44, 0, 0.56, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="t-body px-5 pb-5 pr-12">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-10 text-center">
          <p className="t-body">
            Still unsure? The beta is free, and early users shape what gets built
            next.{" "}
            <a href="#join" className="link-brand text-ink">
              Join the beta
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
