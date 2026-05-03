"use client";

import { Label } from "../primitives/Label";
import { Wordmark } from "../brand/Logo";

export function Footer() {
  return (
    <footer className="w-full border-t border-border bg-bg">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-10 px-5 py-12 md:gap-12 md:px-8 md:py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Wordmark size="lg" />
            <p className="mt-6 max-w-[44ch] text-[14px] font-light leading-[1.6] text-muted">
              The digital twin for maritime trust. A Solana program that
              fuses electronic Bills of Lading, IoT telemetry, and parametric
              insurance to collapse weeks of inter-island dispute into
              minutes, built for the Indonesian archipelago.
            </p>
          </div>
          <div className="md:col-span-2">
            <Label>Demo</Label>
            <ul className="mt-4 flex flex-col gap-2 text-[14px] font-light text-muted">
              <li>
                <a href="/demo" className="transition-colors hover:text-fg">
                  Storyboard
                </a>
              </li>
              <li>
                <a href="#platform" className="transition-colors hover:text-fg">
                  Platform
                </a>
              </li>
              <li>
                <a
                  href="#capabilities"
                  className="transition-colors hover:text-fg"
                >
                  Capabilities
                </a>
              </li>
            </ul>
          </div>
          <div className="md:col-span-2">
            <Label>Geography</Label>
            <ul className="mt-4 flex flex-col gap-2 text-[14px] font-light text-muted">
              <li>Tanjung Perak, Surabaya</li>
              <li>Makassar New Port</li>
              <li>Tanjung Priok, Jakarta</li>
              <li>+ 109 active ports</li>
            </ul>
          </div>
          <div className="md:col-span-3">
            <Label>Stack</Label>
            <ul className="mt-4 flex flex-col gap-2 text-[14px] font-light text-muted">
              <li>· Solana program · Anchor / Rust</li>
              <li>· Metaplex eBL NFT</li>
              <li>· IoT telemetry attestations</li>
              <li>· Parametric insurance via CPI</li>
              <li>· IPFS evidence anchor</li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-3 border-t border-border pt-8 md:flex-row md:items-center md:justify-between">
          <span className="text-[12px] font-light text-muted-light">
            © 2026 Samudra
          </span>
        </div>
      </div>
    </footer>
  );
}
