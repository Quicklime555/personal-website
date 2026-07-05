"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import VariableProximity from "@/components/ui/VariableProximity";
import { useSiteLocale } from "@/components/SiteLocaleProvider";
import { siteCopy } from "@/lib/siteCopy";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const { locale } = useSiteLocale();
  const copy = siteCopy.hero[locale];
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = containerRef.current;
    const title = titleRef.current;
    if (!section || !title) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        title,
        { y: 0, scale: 1, opacity: 1 },
        {
          y: -56,
          scale: 0.84,
          opacity: 0.12,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 0.9,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      <div className="stack-wrap relative rounded-2xl border border-white/60 bg-white/60 px-6 py-24 shadow-sm backdrop-blur-md sm:px-10">
        <div ref={titleRef} className="origin-top-left will-change-transform">
          <h1 className="text-6xl font-black tracking-tight text-neutral-950 sm:text-8xl">
            <VariableProximity
              label="Reed Zheng"
              fromFontVariationSettings="'wght' 560"
              toFontVariationSettings="'wght' 1000"
              containerRef={containerRef}
              radius={100}
              falloff="gaussian"
              className="font-[family-name:var(--font-roboto-flex)]"
            />
          </h1>
        </div>
        <p className="mt-4 text-lg font-semibold text-neutral-700">{copy.school}</p>
        <p className="mt-2 text-lg font-semibold text-neutral-700">{copy.address}</p>
        <p className="mt-2 text-lg font-semibold text-neutral-700">{copy.coffeeChat}</p>

        <div className="mt-6 flex flex-wrap gap-3">
          {copy.badges.map((badge) => (
            <div
              key={badge}
              className="min-w-[170px] rounded-2xl border border-neutral-300 bg-neutral-50/95 px-4 py-3 shadow-[0_1px_0_rgba(255,255,255,0.9)_inset,0_10px_24px_rgba(15,23,42,0.08)] backdrop-blur"
            >
              <div className="text-base font-semibold text-neutral-800 sm:text-[17px]">{badge}</div>
            </div>
          ))}
        </div>

        <p className="mt-8 max-w-4xl text-2xl font-bold text-neutral-800 sm:text-3xl">
          {copy.tagline}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              document.getElementById("living")?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className="inline-flex items-center rounded-lg bg-neutral-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-neutral-700"
          >
            {copy.cta}
          </button>
        </div>
      </div>
    </section>
  );
}


