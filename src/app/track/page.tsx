import type { Metadata } from "next";
import { TrackClient } from "@/components/track-client";

export const metadata: Metadata = {
  title: "Track your purchase",
  description:
    "Follow your TheIAM Autos purchase from reservation to handover. See what is complete, what is in progress and what happens next.",
};

export default function TrackPage() {
  return <TrackClient />;
}
