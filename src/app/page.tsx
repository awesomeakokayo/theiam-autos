import { ArrivalSequence } from "@/components/home/arrival-sequence";
import { ClosingCta } from "@/components/home/closing-cta";
import { Collection } from "@/components/home/collection";
import { FounderTeaser } from "@/components/home/founder-teaser";
import { Hero } from "@/components/home/hero";
import { Origins } from "@/components/home/origins";
import { arrivalCars } from "@/data/cars";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ArrivalSequence cars={arrivalCars} />
      <Origins />
      <Collection />
      <FounderTeaser />
      <ClosingCta />
    </>
  );
}
