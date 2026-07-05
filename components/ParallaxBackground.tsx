"use client";

import DotGrid from "@/components/ui/DotGrid";

export function ParallaxBackground() {
  return (
    <div className="fixed inset-0 -z-10">
      <DotGrid dotSize={5} gap={15} baseColor="#2f293a" activeColor="#5227ff"
        proximity={120} shockRadius={250} shockStrength={5} resistance={750} returnDuration={1.5} />
    </div>
  );
}
