"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "./motion";
import { BriefcaseIcon, BuildingIcon, CapIcon, HouseIcon } from "./icons";

const people = [
  { label: "Young professionals", Icon: BriefcaseIcon, size: 64, x: 92, y: 92 },
  { label: "Students", Icon: CapIcon, size: 72, x: 434, y: 88 },
  { label: "Families", Icon: HouseIcon, size: 72, x: 92, y: 434 },
  { label: "Organisations", Icon: BuildingIcon, size: 64, x: 438, y: 438 },
];

export function Connect() {
  const { scrollY } = useScroll();
  const rotate = useTransform(scrollY, [0, 6600], [-16, 16], { clamp: true });

  return (
    <section id="audience" className="relative mt-[100px] overflow-hidden pb-[46px] pt-[66px]">
      <div className="page">
        {/* The orbit is authored on a 594px square and scaled down on narrow
            screens so the ring and its tiles stay inside the viewport. */}
        <div className="relative mx-auto h-[386px] w-full md:h-[594px]">
          <div className="absolute left-1/2 top-1/2 h-[594px] w-[594px] -translate-x-1/2 -translate-y-1/2 scale-[0.62] md:scale-100">
            <div className="relative flex h-full w-full items-center justify-center">
              <motion.div
                style={{ rotate }}
                className="absolute inset-0 rounded-full border border-hairline"
              />
              {people.map((p, i) => (
                <motion.div
                  key={p.label}
                  className="absolute flex items-center justify-center rounded-[24px] bg-white shadow-tile"
                  style={{ left: p.x, top: p.y, width: p.size, height: p.size }}
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    duration: 6 + i * 0.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.3,
                  }}
                >
                  <p.Icon className="h-[52%] w-[52%] text-brand" />
                </motion.div>
              ))}

              <Reveal className="relative z-10 flex w-[320px] flex-col items-center gap-[6px] text-center">
                <span className="t-eyebrow">Who it&rsquo;s for</span>
                <h2 className="t-h2 w-full">
                  <span className="text-muted">Built for people</span>
                  <br />
                  building awareness.
                </h2>
                <p className="t-body mt-2">
                  Young professionals, students, families and organisations.
                  Anyone who knows what they earn but not where it goes.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
