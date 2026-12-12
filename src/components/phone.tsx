"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

/**
 * Where the screen sits inside public/assets/phone-frame.png.
 * Measured from the asset (1004x2048) so the live screen lines up with the
 * bezel at any size instead of bleeding over it.
 */
const SCREEN = { x0: 0.0498, y0: 0.0215, x1: 0.9512, y1: 0.9775, radius: 0.129 };

type PhoneProps = {
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  designWidth?: number;
};

/**
 * Phone frame asset with a live screen layered exactly inside the bezel.
 * The screen is authored at a fixed design width and scaled to fit, so the
 * same UI reads correctly in every phone size on the page.
 */
export function Phone({
  children,
  className = "",
  style,
  designWidth = 268,
}: PhoneProps) {
  const positioned = /(^|\s)absolute(\s|$)/.test(className);
  const boxRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const update = () => setBox({ w: el.clientWidth, h: el.clientHeight });
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const screenW = box.w * (SCREEN.x1 - SCREEN.x0);

  return (
    <div
      ref={boxRef}
      style={style}
      className={`${positioned ? "" : "relative"} ${className}`}
    >
      <img
        src="/assets/phone-frame.png"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        className="absolute overflow-hidden"
        style={{
          left: box.w * SCREEN.x0,
          top: box.h * SCREEN.y0,
          width: screenW,
          height: box.h * (SCREEN.y1 - SCREEN.y0),
          borderRadius: screenW * SCREEN.radius,
        }}
      >
        <PhoneScreen designWidth={designWidth}>{children}</PhoneScreen>
      </div>
    </div>
  );
}

function PhoneScreen({
  children,
  designWidth,
}: {
  children: ReactNode;
  designWidth: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ scale: 1, height: 572 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return;
      const scale = w / designWidth;
      setBox({ scale, height: h / scale });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [designWidth]);

  return (
    <div ref={ref} className="relative h-full w-full overflow-hidden">
      <div
        style={{
          width: designWidth,
          height: box.height,
          transform: `scale(${box.scale})`,
          transformOrigin: "top left",
        }}
      >
        {children}
      </div>
    </div>
  );
}
