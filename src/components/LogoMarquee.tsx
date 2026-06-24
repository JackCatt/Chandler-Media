"use client";

import Image from "next/image";

const logos = [
  { src: "/logo-lightspeed.png", alt: "Lightspeed", invert: true, scale: "" },
  { src: "/logo-maven.png", alt: "Maven", invert: true, scale: "" },
  { src: "/logo-tenzo.webp", alt: "Tenzo", invert: true, scale: "scale-[2]" },
  { src: "/logo-companywatch.png", alt: "Company Watch", invert: false, scale: "" },
  { src: "/logo-clearcourse.png", alt: "ClearCourse", invert: true, scale: "scale-[3.5]" },
  { src: "/logo-lanware.webp", alt: "Lanware", invert: false, scale: "" },
  { src: "/logo-shopline.webp", alt: "Shopline", invert: true, scale: "" },
];

export default function LogoMarquee() {
  return (
    <div className="relative overflow-hidden">
      <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-dark to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-dark to-transparent z-10 pointer-events-none" />

      <div className="flex animate-marquee">
        {[0, 1, 2].map((set) => (
          <div key={set} className="flex shrink-0 items-center gap-16 pr-16">
            {logos.map((logo) => (
              <div key={`${set}-${logo.alt}`} className="shrink-0 h-5 w-28 relative flex items-center justify-center overflow-hidden">
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={200}
                  height={40}
                  className={`max-h-5 w-auto max-w-full object-contain ${logo.scale} ${
                    logo.invert ? "opacity-40 brightness-0 invert" : "opacity-40"
                  }`}
                />
              </div>
            ))}
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-100% / 3)); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </div>
  );
}
