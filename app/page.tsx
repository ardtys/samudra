import { Nav } from "@/components/landing/Nav";
import { Hero } from "@/components/landing/Hero";
import { Problem } from "@/components/landing/Problem";
import { Platform } from "@/components/landing/Platform";
import { Archipelago } from "@/components/landing/Archipelago";
import { Capabilities } from "@/components/landing/Capabilities";
import { StoryPreview } from "@/components/landing/StoryPreview";
import { Difference } from "@/components/landing/Difference";
import { CTA } from "@/components/landing/CTA";
import { Footer } from "@/components/landing/Footer";

export default function Page() {
  return (
    <main className="flex min-h-screen flex-col bg-bg">
      <Nav />
      <Hero />
      <Problem />
      <Platform />
      <Archipelago />
      <Capabilities />
      <StoryPreview />
      <Difference />
      <CTA />
      <Footer />
    </main>
  );
}
