"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const links = [
  { label: "Product", href: "#product" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Who It's For", href: "#audience" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-5 z-50 flex justify-center px-5">
        <nav className="pointer-events-auto flex h-[54px] w-full max-w-[800px] items-center justify-between rounded-[24px] bg-ink/70 p-2 backdrop-blur-[10px]">
          <a href="#hero" className="flex items-center gap-[10px] pl-1">
            <span className="flex h-[34px] w-[34px] items-center justify-center rounded-[12px] bg-white">
              <img src="/assets/antriofin-logo.png" alt="" className="h-[26px] w-[26px] object-contain" />
            </span>
            <span className="text-[20px] font-semibold leading-[20px] tracking-[-0.04em] text-white">
              Antriofin
            </span>
          </a>

          <div className="hidden items-center gap-5 md:flex">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="link-brand link-brand-dark t-nav text-white"
              >
                {l.label}
              </a>
            ))}
          </div>

          <a
            href="#join"
            className="hidden h-9 items-center rounded-[16px] bg-brand px-[18px] t-nav text-white transition-transform duration-300 ease-[cubic-bezier(0.44,0,0.56,1)] hover:scale-[1.03] md:flex"
          >
            Join Beta
          </a>

          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-[12px] md:hidden"
          >
            <span className="flex flex-col gap-[5px]">
              <span className="block h-[2px] w-4 rounded-full bg-white" />
              <span className="block h-[2px] w-4 rounded-full bg-white" />
            </span>
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.44, 0, 0.56, 1] }}
            className="fixed inset-0 z-40 bg-ink/90 px-6 pb-10 pt-24 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-6">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-[22px] font-medium leading-[1.4] tracking-[-0.04em] text-white"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#join"
                onClick={() => setOpen(false)}
                className="mt-2 flex h-12 w-full items-center justify-center rounded-[16px] bg-brand t-nav text-white"
              >
                Join Beta
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
