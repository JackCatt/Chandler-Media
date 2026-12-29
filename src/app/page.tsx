import type { Metadata } from "next";
import HomePage from "@/components/home/HomePage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${site.name} | Case study films for fintech, financial services and B2B tech` },
  description:
    "We turn your happiest customer into a case study film plus social cut-downs, sales snippets, stills and a written case study.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return <HomePage />;
}
