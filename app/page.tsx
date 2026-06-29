import { Nav } from "@/components/Nav";
import { Hero } from "@/components/sections/Hero";
import { Thinking } from "@/components/sections/Thinking";
import { Doing } from "@/components/sections/Doing";
import { Living } from "@/components/sections/Living";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-neutral-900">
      <Nav />
      <Hero />
      <Thinking />
      <Doing />
      <Living />
      <footer className="border-t border-neutral-200 py-8 text-center text-sm text-neutral-400">
        © 2026 Reed Zheng
      </footer>
    </main>
  );
}
