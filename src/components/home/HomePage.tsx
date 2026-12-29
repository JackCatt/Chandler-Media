import CTABand from "@/components/CTABand";
import Hero from "./Hero";
import Logos from "./Logos";
import Process from "./Process";
import Programmes from "./Programmes";
import Spec from "./Spec";
import Testimonial from "./Testimonial";
import Work from "./Work";

export default function HomePage({ idea }: { idea?: "deck" | "split" | "cream" }) {
  return (
    <>
      <Hero idea={idea} />
      <Logos />
      <Spec />
      <Work />
      <Process />
      <Programmes />
      <Testimonial />
      <CTABand />
    </>
  );
}
