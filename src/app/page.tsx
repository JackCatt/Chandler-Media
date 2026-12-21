import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import Logos from "@/components/home/Logos";
import Marquee from "@/components/home/Marquee";
import Kit from "@/components/home/Kit";
import Work from "@/components/home/Work";
import Process from "@/components/home/Process";
import Buy from "@/components/home/Buy";
import Why from "@/components/home/Why";
import Testimonial from "@/components/home/Testimonial";
import CTABand from "@/components/CTABand";
import { site, showPrices } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${site.name} | Case study films for fintech, financial services and B2B tech` },
  description: `We turn your happiest customer into a case study film plus social cut-downs, sales snippets, stills and a written case study.${
    showPrices ? " From £2,200 per case study." : ""
  }`,
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Work />
      <Logos />
      <Kit />
      <Why />
      <Process />
      <Buy />
      <Testimonial />
      <CTABand label="Ready when you are" />
    </>
  );
}
