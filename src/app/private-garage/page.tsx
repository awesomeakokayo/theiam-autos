import type { Metadata } from "next";
import { PrivateGarage } from "@/components/home/private-garage";

export const metadata: Metadata = {
  title: "The Private Garage",
  description:
    "First access to selected arrivals, private offers and cars TheIAM Autos does not post on TikTok.",
};

export default function PrivateGaragePage() {
  return (
    <div className="bg-chalk pt-[4.5rem] lg:pt-20">
      <PrivateGarage />
    </div>
  );
}
