import type { Metadata } from "next";
import HomePage from "@/components/home/HomePage";

/* Temporary: the alternative homepage tops, for comparing. Delete before this goes live. */
export const metadata: Metadata = { title: "Homepage idea", robots: { index: false } };
export const dynamicParams = false;
export const generateStaticParams = () => [{ idea: "split" }, { idea: "cream" }];

export default async function IdeaPage(props: PageProps<"/ideas/[idea]">) {
  const { idea } = await props.params;
  return <HomePage idea={idea as "split" | "cream"} />;
}
