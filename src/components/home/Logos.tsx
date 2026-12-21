import Image from "next/image";
import { clients } from "@/lib/site";
import Check from "../Check";

export default function Logos() {
  return (
    <section className="bg-cream px-6 md:px-12 pt-20 pb-16 md:pt-24 md:pb-20">
      <div className="mx-auto max-w-[1200px]">
        <h2 className="mb-10 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          Trusted by marketing teams at <Check note="logos" />
        </h2>
        <ul className="grid grid-cols-2 items-center gap-x-10 gap-y-10 sm:grid-cols-4 lg:grid-cols-7">
          {clients.map((c) => (
            <li key={c.name} className="flex justify-center">
              <Image
                src={c.logo}
                alt={c.name}
                width={c.width}
                height={80}
                sizes="140px"
                className="h-6 md:h-7 w-auto max-w-[130px] object-contain opacity-70"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
