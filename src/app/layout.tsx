import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { nav, site } from "@/lib/site";
import "./globals.css";

// One family for everything, kept tight.
const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Case study films for fintech and B2B tech`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: site.name,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      className={interTight.variable}
      suppressHydrationWarning
    >
      <head>
        {/* Lets the CSS hide scroll-reveal content only when JavaScript is running. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <Nav items={nav} />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
