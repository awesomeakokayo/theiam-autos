import Link from "next/link";
import { Stamp } from "@/components/stamp";
import { ButtonLink } from "@/components/ui/button-link";
import { generalWhatsApp, site } from "@/data/site";

const footerColumns = [
  {
    heading: "Explore",
    links: [
      { label: "Inventory", href: "/inventory" },
      { label: "China sourcing", href: "/sourcing" },
      { label: "Private Garage", href: "/private-garage" },
      { label: "Track order", href: "/track" },
    ],
  },
  {
    heading: "The House",
    links: [
      { label: "About Akintunde", href: "/about" },
      { label: "How buying works", href: "/how-it-works" },
      { label: "Design direction", href: "/design" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-midnight text-chalk">
      <div className="shell pb-10 pt-20 lg:pt-28">
        <div className="grid gap-14 border-b border-chalk/10 pb-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="eyebrow text-mist">TheIAM Autos · Ibadan</p>
            <p className="mt-5 max-w-3xl font-display text-[clamp(2.8rem,5.8vw,5.8rem)] font-bold leading-[0.85] tracking-[-0.01em]">
              A clearer way to buy{" "}
              <span className="signal-underline text-white">your next car.</span>
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/inventory" variant="light">
                Explore inventory
              </ButtonLink>
              <ButtonLink
                href={generalWhatsApp}
                external
                icon="whatsapp"
                variant="outline-light"
              >
                Talk to Akintunde
              </ButtonLink>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-10 lg:col-span-5">
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
              {footerColumns.map((column) => (
                <div key={column.heading}>
                  <h2 className="eyebrow text-mist">{column.heading}</h2>
                  <ul className="mt-5 space-y-3">
                    {column.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="text-sm text-chalk/80 transition-colors duration-300 hover:text-white"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <div>
                <h2 className="eyebrow text-mist">Visit / Contact</h2>
                <ul className="mt-5 space-y-3 text-sm text-chalk/80">
                  <li>
                    <a
                      href={generalWhatsApp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors duration-300 hover:text-white"
                    >
                      {site.phoneDisplay}
                    </a>
                  </li>
                  <li>
                    <a
                      href={site.tiktokUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors duration-300 hover:text-white"
                    >
                      TikTok {site.tiktokHandle}
                    </a>
                  </li>
                  <li className="text-mist">
                    {site.city}, {site.state}
                    <br />
                    Nigeria
                  </li>
                  <li className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-mist">
                    RC {site.rc}
                  </li>
                </ul>
              </div>
            </div>
            <Stamp className="size-28 self-start text-chalk/70 sm:self-end" />
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-6 text-[0.68rem] leading-relaxed text-mist lg:flex-row lg:items-start lg:justify-between">
          <p>
            © 2026 TheIAM Autos · RC {site.rc} · {site.city}, {site.state}, Nigeria
          </p>
          <p className="max-w-xl lg:text-right">
            Clickable prototype. Vehicle imagery is licensed stock used as a
            placeholder for Akintunde&rsquo;s own photography; specifications and
            prices are illustrative.
          </p>
        </div>
      </div>
    </footer>
  );
}
