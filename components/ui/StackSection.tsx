"use client";

import { useRef, useEffect, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface StackSectionProps {
  children: ReactNode;
  className?: string;
  last?: boolean;
  index?: number;
}

export function StackSection({ children, className = "", last = false, index = 0 }: StackSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const inner = innerRef.current;
    if (!el || !inner) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      if (last) {
        gsap.set(inner, { clearProps: "all" });
        return;
      }

      const clamp = gsap.utils.clamp(0, 1);
      const easeOut = gsap.parseEase("power3.out");
      const easeOvershoot = gsap.parseEase("back.out(2.2)");

      gsap.set(inner, {
        y: 92,
        scale: 0.986,
        opacity: 0.94,
        borderRadius: "24px",
      });

      ScrollTrigger.create({
        trigger: el,
        start: "top bottom+=6%",
        end: "top top+=36%",
        scrub: 1.8,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const eased = easeOvershoot(self.progress);
          const radius = Math.max(0, 24 - eased * 24);

          gsap.set(inner, {
            y: 92 - eased * 92,
            scale: 0.986 + eased * 0.014,
            opacity: 0.94 + Math.min(eased, 1) * 0.06,
            borderRadius: `${radius}px`,
          });
        },
      });

      ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom bottom",
        scrub: 3.2,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const release = clamp((self.progress - 0.9) / 0.1);
          const eased = easeOut(release);

          gsap.set(inner, {
            y: -eased * 3,
            scale: 1 - eased * 0.004,
            opacity: 1 - eased * 0.006,
            borderRadius: `${eased * 7}px`,
          });
        },
        onLeave: () => {
          gsap.set(inner, {
            y: -3,
            scale: 0.996,
            opacity: 0.994,
            borderRadius: "7px",
          });
        },
        onEnterBack: () => {
          gsap.set(inner, {
            y: 0,
            scale: 1,
            opacity: 1,
            borderRadius: "0px",
          });
        },
      });
    }, el);

    return () => ctx.revert();
  }, [last]);

  return (
    <div
      ref={ref}
      className={`relative ${last ? "" : "min-h-[162svh] md:min-h-[178svh]"} ${className}`}
      style={{ zIndex: index }}
    >
      <div
        ref={innerRef}
        className={`${last ? "" : "sticky top-4 md:top-5"} will-change-transform origin-top`}
      >
        {children}
      </div>
    </div>
  );
}
