import { Nav } from "@/components/Nav";
import { Hero } from "@/components/sections/Hero";
import { Beliefs } from "@/components/sections/Beliefs";
import { Current } from "@/components/sections/Current";
import { Dream } from "@/components/sections/Dream";
import { Hobbies } from "@/components/sections/Hobbies";
import { Knowledge } from "@/components/sections/Knowledge";
import { Contact } from "@/components/sections/Contact";
import { Collab } from "@/components/sections/Collab";
import { CurtainFooter } from "@/components/sections/CurtainFooter";
import { ParallaxBackground } from "@/components/ParallaxBackground";
import { SiteLocaleProvider } from "@/components/SiteLocaleProvider";
import { StackSection } from "@/components/ui/StackSection";

const pageOrnaments = [
  {
    src: "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png",
    className:
      "left-0 top-4 w-[76px] opacity-40 sm:left-1 sm:w-[98px] md:left-2 md:top-5 md:w-[128px] lg:left-4 lg:top-6 lg:w-[164px]",
  },
  {
    src: "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png",
    className:
      "bottom-14 left-1 w-[68px] opacity-35 sm:left-2 sm:w-[86px] md:bottom-12 md:left-4 md:w-[110px] lg:bottom-10 lg:left-8 lg:w-[142px]",
  },
  {
    src: "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png",
    className:
      "right-0 top-4 w-[76px] opacity-40 sm:right-1 sm:w-[98px] md:right-2 md:top-5 md:w-[128px] lg:right-4 lg:top-6 lg:w-[164px]",
  },
  {
    src: "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png",
    className:
      "bottom-14 right-1 w-[74px] opacity-35 sm:right-2 sm:w-[94px] md:bottom-12 md:right-4 md:w-[118px] lg:bottom-10 lg:right-8 lg:w-[152px]",
  },
];

export default function Home() {
  return (
    <SiteLocaleProvider>
      <main className="site-shell min-h-screen text-[color:var(--foreground)]">
        <ParallaxBackground />
        <div className="pointer-events-none fixed inset-0 z-[1]" aria-hidden="true">
          {pageOrnaments.map((ornament) => (
            <img
              key={ornament.src}
              src={ornament.src}
              alt=""
              loading="lazy"
              className={`absolute h-auto select-none ${ornament.className}`}
            />
          ))}
        </div>
        <div className="relative z-10">
          <Nav />
          <StackSection index={80}>
            <Hero />
          </StackSection>
          <StackSection index={70}>
            <Beliefs />
          </StackSection>
          <StackSection index={60}>
            <Current />
          </StackSection>
          <StackSection index={50}>
            <Dream />
          </StackSection>
          <StackSection index={40}>
            <Hobbies />
          </StackSection>
          <StackSection index={30}>
            <Knowledge />
          </StackSection>
          <StackSection index={20}>
            <Contact />
          </StackSection>
          <StackSection index={10} last>
            <Collab />
          </StackSection>
          <CurtainFooter />
        </div>
      </main>
    </SiteLocaleProvider>
  );
}
