import type { Metadata } from "next";
import { Founder, HouseStats } from "@/components/home/founder";

export const metadata: Metadata = {
  title: "The House",
  description:
    "Meet Akintunde, the person behind TheIAM Autos in Ibadan. Registered RC 9301384. Curated cars, clear provenance, honest updates.",
};

export default function AboutPage() {
  return (
    <div className="bg-chalk pt-[4.5rem] lg:pt-20">
      <Founder />
      <HouseStats />
    </div>
  );
}
