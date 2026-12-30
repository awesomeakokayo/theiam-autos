import type { Metadata } from "next";
import { BuyingProcess } from "@/components/home/buying-process";

export const metadata: Metadata = {
  title: "How buying works",
  description:
    "From first message to delivery: how reserving, verifying, tracking and receiving your vehicle works at TheIAM Autos.",
};

export default function HowItWorksPage() {
  return (
    <div className="bg-midnight pt-[4.5rem] lg:pt-20">
      <BuyingProcess />
    </div>
  );
}
