import type { Metadata } from "next";
import { Playground } from "@/components/playground/Playground";

export const metadata: Metadata = {
  title: "Playground · Samudra",
  description:
    "Drag the inputs and watch the Samudra cascade program evaluate live: route deviation, cold-chain breach, seal break, confidence scoring, and the on-chain response on Solana.",
};

export default function PlaygroundPage() {
  return <Playground />;
}
