import Image from "next/image";

export default function Footer() {
  return (
    <footer className="dark-section text-text-on-dark py-16 md:py-20 px-8 md:px-12">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid md:grid-cols-2 gap-10 md:gap-20">
          <div>
            <div className="mb-4">
              <Image
                src="/logo-white.png"
                alt="Chandler Media"
                width={180}
                height={32}
                className="h-5 w-auto"
              />
            </div>
            <p className="text-[13px] leading-[1.7] text-muted-dark max-w-sm">
              The customer-story team for financial &amp; technology brands.
            </p>
          </div>

          <div className="md:text-right">
            <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-text-on-dark/30 mb-3">
              Contact
            </p>
            <a
              href="mailto:jack@chandlermedia.co.uk"
              className="text-[13px] text-text-on-dark/70 hover:text-text-on-dark transition-colors duration-200 block mb-1"
            >
              jack@chandlermedia.co.uk
            </a>
            {/* PLACEHOLDER: Replace with real LinkedIn URL */}
            <a
              href="https://www.linkedin.com/company/35681739/admin/dashboard/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] text-text-on-dark/70 hover:text-text-on-dark transition-colors duration-200"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-border-dark">
          <p className="text-[11px] text-text-on-dark/30">
            &copy; 2026 chandlermedia -all rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
