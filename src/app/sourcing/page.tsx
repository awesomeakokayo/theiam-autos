import type { Metadata } from "next";
import { SourcingCallout } from "@/components/home/sourcing-callout";

export const metadata: Metadata = {
  title: "China sourcing",
  description:
    "Tell Akintunde what you want. TheIAM Autos sources new cars, SUVs and trucks from China to your door with one clear landed quote.",
};

export default function SourcingPage() {
  return <SourcingCallout />;
}
