"use client";

import { useLang } from "./usePrefs";

// Lightweight key/value translations. Only strings that actually appear in
// the landing UI are included — story captions and demo overlays remain in
// English so the storyboard timing stays consistent across locales.

const dict = {
  en: {
    "nav.problem": "The problem",
    "nav.platform": "Platform",
    "nav.archipelago": "Archipelago",
    "nav.playground": "Playground",
    "nav.watch_demo": "Watch demo",
    "nav.demo": "Demo",

    "hero.live_strip": "Live · 4,829,103 blocks · 12,402 vessels",
    "hero.title_a": "The digital twin",
    "hero.title_b": "for ",
    "hero.title_c": "maritime trust.",
    "hero.subtitle":
      "Samudra pairs every Indonesian inter-island shipment with an on-chain replica. Electronic Bills of Lading, GPS, temperature, and seal telemetry, fused in a single smart contract that detects tampering and resolves disputes",
    "hero.subtitle_emphasis": "before the ship arrives",
    "hero.watch_story": "Watch the 4-minute story",
    "hero.see_platform": "See the platform",

    "problem.label": "The problem",
    "problem.title": "In maritime trade, the truth arrives last.",
    "problem.body":
      "Bills of lading are still mostly paper. IoT sensors stream into private dashboards, not contracts. By the time anyone notices a cold-chain breach or a broken seal, the cargo has already been accepted, and the dispute has already begun.",
    "problem.fact_1": "to discover that a container has been tampered with, usually only when it arrives at port.",
    "problem.fact_2": "to settle a marine cargo insurance claim through manual investigation and disputed paperwork.",
    "problem.fact_3": "across Indonesia move millions of containers each year, with limited end-to-end visibility.",
    "problem.chip_1": "Discovery delay",
    "problem.chip_2": "Claim cycle",
    "problem.chip_3": "Scale",

    "platform.label": "The platform",
    "platform.title_a": "Three layers.",
    "platform.title_b": "One coherent record.",
    "platform.body":
      "The trade document, the IoT stream, and the response logic live in the same smart contract, so the truth about a shipment is one artifact, not three reports that can disagree.",

    "archipelago.label": "Built for the archipelago",
    "archipelago.title_a": "Indonesia is",
    "archipelago.title_b": "17,508 islands",
    "archipelago.title_c": "connected by",
    "archipelago.title_d": "ships",
    "archipelago.body":
      "Inter-island cargo is the lifeline of the Indonesian economy, and the most trust-starved corner of global maritime trade. Samudra is designed for this geography first, not retrofitted from a North-Atlantic playbook.",

    "capabilities.label": "Capabilities",
    "capabilities.title_a": "Eight primitives.",
    "capabilities.title_b": "Every step of the voyage.",

    "story.label": "The story you’re about to watch",
    "story.title_a": "Seven acts.",
    "story.title_b": "Four minutes.",
    "story.title_c": "One container.",
    "story.body":
      "The demo follows a real cargo flow: a vaccine shipment that goes wrong mid-voyage, and the contract that resolves it before the ship reaches port. Each act shows you exactly which signal the contract is acting on.",
    "story.cta": "Begin storyboard",

    "difference.label": "The difference",
    "difference.body":
      "The same shipment, run through the same voyage, with and without Samudra. Watch the demo to see the cascade unfold in real time.",
    "difference.without": "Without Samudra",
    "difference.with": "With Samudra",
    "difference.recommended": "Recommended",

    "cta.title_a": "See it happen",
    "cta.title_b": "in four minutes.",
    "cta.body":
      "A vaccine shipment leaves Surabaya bound for Makassar. Mid-voyage, something goes wrong. Watch how the contract responds, before the ship even arrives.",
    "cta.start": "Start the demo",
    "cta.aside": "~4 minutes · auto-plays · keyboard controls",
  },
  id: {
    "nav.problem": "Masalah",
    "nav.platform": "Platform",
    "nav.archipelago": "Nusantara",
    "nav.playground": "Playground",
    "nav.watch_demo": "Lihat demo",
    "nav.demo": "Demo",

    "hero.live_strip": "Live · 4.829.103 blok · 12.402 kapal",
    "hero.title_a": "Digital twin",
    "hero.title_b": "untuk ",
    "hero.title_c": "kepercayaan maritim.",
    "hero.subtitle":
      "Samudra memasangkan setiap pengiriman antar-pulau di Indonesia dengan replika on-chain. Bill of Lading elektronik, GPS, suhu, dan telemetri segel, disatukan dalam satu smart contract yang mendeteksi tampering dan menyelesaikan sengketa",
    "hero.subtitle_emphasis": "sebelum kapal tiba",
    "hero.watch_story": "Tonton cerita 4 menit",
    "hero.see_platform": "Lihat platform",

    "problem.label": "Masalah",
    "problem.title": "Di perdagangan maritim, kebenaran tiba paling akhir.",
    "problem.body":
      "Bill of Lading sebagian besar masih kertas. Sensor IoT mengalir ke dashboard pribadi, bukan ke kontrak. Saat ada yang menyadari rantai dingin terputus atau segel rusak, kargo sudah diterima, dan sengketa sudah dimulai.",
    "problem.fact_1": "untuk menyadari kontainer telah dirusak, biasanya baru saat tiba di pelabuhan.",
    "problem.fact_2": "untuk menyelesaikan klaim asuransi kargo via investigasi manual dan dokumen yang disengketakan.",
    "problem.fact_3": "di seluruh Indonesia memindahkan jutaan kontainer per tahun, dengan visibilitas end-to-end yang terbatas.",
    "problem.chip_1": "Telat ketahuan",
    "problem.chip_2": "Siklus klaim",
    "problem.chip_3": "Skala",

    "platform.label": "Platform",
    "platform.title_a": "Tiga lapis.",
    "platform.title_b": "Satu catatan koheren.",
    "platform.body":
      "Dokumen dagang, stream IoT, dan logika respons hidup di smart contract yang sama, jadi kebenaran tentang sebuah pengiriman adalah satu artefak, bukan tiga laporan yang bisa berbeda.",

    "archipelago.label": "Dibangun untuk Nusantara",
    "archipelago.title_a": "Indonesia adalah",
    "archipelago.title_b": "17.508 pulau",
    "archipelago.title_c": "yang terhubung oleh",
    "archipelago.title_d": "kapal",
    "archipelago.body":
      "Logistik antar-pulau adalah urat nadi ekonomi Indonesia, dan sudut paling kekurangan kepercayaan dari perdagangan maritim global. Samudra dirancang untuk geografi ini sejak awal, bukan retrofit dari playbook Atlantik Utara.",

    "capabilities.label": "Kapabilitas",
    "capabilities.title_a": "Delapan primitif.",
    "capabilities.title_b": "Tiap langkah pelayaran.",

    "story.label": "Cerita yang akan kamu tonton",
    "story.title_a": "Tujuh babak.",
    "story.title_b": "Empat menit.",
    "story.title_c": "Satu kontainer.",
    "story.body":
      "Demo mengikuti alur kargo nyata: pengiriman vaksin yang bermasalah di tengah pelayaran, dan kontrak yang menyelesaikannya sebelum kapal tiba di pelabuhan. Tiap babak menunjukkan persis sinyal mana yang sedang ditindaklanjuti kontrak.",
    "story.cta": "Mulai storyboard",

    "difference.label": "Perbedaannya",
    "difference.body":
      "Pengiriman yang sama, melalui pelayaran yang sama, dengan dan tanpa Samudra. Lihat demo untuk menyaksikan cascade berjalan secara real-time.",
    "difference.without": "Tanpa Samudra",
    "difference.with": "Dengan Samudra",
    "difference.recommended": "Direkomendasikan",

    "cta.title_a": "Saksikan langsung",
    "cta.title_b": "dalam empat menit.",
    "cta.body":
      "Pengiriman vaksin berangkat dari Surabaya menuju Makassar. Di tengah pelayaran, terjadi sesuatu. Lihat bagaimana kontrak merespons, sebelum kapal bahkan tiba.",
    "cta.start": "Mulai demo",
    "cta.aside": "~4 menit · auto-play · shortcut keyboard",
  },
} as const;

type Key = keyof (typeof dict)["en"];

export function useT() {
  const [lang] = useLang();
  return (key: Key): string => dict[lang][key] ?? dict.en[key] ?? key;
}
