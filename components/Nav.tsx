"use client";

import { useEffect, useMemo, useState } from "react";
import PillNav from "@/components/PillNav";
import { useSiteLocale } from "@/components/SiteLocaleProvider";
import { siteCopy } from "@/lib/siteCopy";

export function Nav() {
  const { locale, setLocale } = useSiteLocale();
  const [activeHref, setActiveHref] = useState("#hero");
  const [showBrand, setShowBrand] = useState(false);

  const items = useMemo(
    () => [
      { label: siteCopy.nav[locale][0], href: "#hero", ariaLabel: siteCopy.nav[locale][0] },
      { label: siteCopy.nav[locale][1], href: "#beliefs", ariaLabel: siteCopy.nav[locale][1] },
      { label: siteCopy.nav[locale][2], href: "#living", ariaLabel: siteCopy.nav[locale][2] },
    ],
    [locale]
  );

  useEffect(() => {
    const trackedSections = [
      { href: "#hero", domId: "hero" },
      { href: "#beliefs", domId: "beliefs" },
      { href: "#living", domId: "living" },
    ];

    const onScroll = () => {
      const viewportAnchor = window.innerHeight * 0.32;
      let current = trackedSections[0]?.href ?? "#hero";

      for (const section of trackedSections) {
        const el = document.getElementById(section.domId);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= viewportAnchor) {
          current = section.href;
        }
      }

      setActiveHref(current);
      setShowBrand(window.scrollY > window.innerHeight * 0.18);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="fixed inset-x-0 top-4 z-[200]">
      <div className="section-wrap">
        <PillNav
          key={locale}
          items={items}
          activeHref={activeHref}
          brand={{ label: "Reed Zheng", visible: showBrand }}
          baseColor="#0b0b0d"
          pillColor="#f4f4ef"
          pillTextColor="#0a0a0a"
          hoveredPillTextColor="#ffffff"
          ease="power3.easeOut"
          initialLoadAnimation
          extraAction={{
            label: locale === "zh" ? "EN" : "ZH",
            onClick: () => setLocale(locale === "zh" ? "en" : "zh"),
          }}
        />
      </div>
    </nav>
  );
}

