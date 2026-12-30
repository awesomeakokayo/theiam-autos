"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, Search, X } from "lucide-react";
import { Logo } from "@/components/logo";
import { Stamp } from "@/components/stamp";
import { ButtonLink } from "@/components/ui/button-link";
import { WhatsAppIcon } from "@/components/icons";
import { generalWhatsApp, site } from "@/data/site";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Inventory", href: "/inventory" },
  { label: "Sourcing", href: "/sourcing" },
  { label: "The House", href: "/about" },
  { label: "How buying works", href: "/how-it-works" },
  { label: "Private Garage", href: "/private-garage" },
];

const mobileLinks = [
  { label: "Inventory", href: "/inventory", index: "01" },
  { label: "Sourcing", href: "/sourcing", index: "02" },
  { label: "The House", href: "/about", index: "03" },
  { label: "How buying works", href: "/how-it-works", index: "04" },
  { label: "Private Garage", href: "/private-garage", index: "05" },
  { label: "Track order", href: "/track", index: "06" },
  { label: "Design direction", href: "/design", index: "07" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const threshold = isHome ? Math.max(360, window.innerHeight * 0.7) : 24;
      setScrolled(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isHome]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenPath(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const overDark = open || (isHome && !scrolled);
  const solid = !overDark;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,color,border-color] duration-500",
          solid
            ? "border-b border-midnight/10 bg-chalk/95 text-midnight backdrop-blur-md"
            : "border-b border-transparent bg-transparent text-chalk",
        )}
      >
        <div className="shell flex h-[4.5rem] items-center justify-between gap-6 lg:h-20">
          <Logo />

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex xl:gap-9">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "font-display text-[0.98rem] font-semibold leading-none tracking-[0.1em] transition-all duration-300",
                    solid ? "hover:text-midnight" : "hover:text-white",
                    active && !solid && "text-white",
                    active && solid && "underline decoration-midnight decoration-2 underline-offset-[7px]",
                    active ? "opacity-100" : "opacity-70 hover:opacity-100",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            <Link
              href="/inventory#search"
              aria-label="Search inventory"
              className={cn(
                "inline-flex size-10 items-center justify-center rounded-full border border-current/20 transition-colors duration-300",
                solid
                  ? "hover:border-midnight hover:bg-midnight hover:text-chalk"
                  : "hover:border-white hover:bg-white hover:text-midnight",
              )}
            >
              <Search className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/track"
              aria-current={pathname === "/track" ? "page" : undefined}
              className={cn(
                "hidden font-display text-[0.98rem] font-semibold leading-none tracking-[0.1em] transition-all duration-300 hover:opacity-100 xl:inline",
                solid ? "hover:text-midnight" : "hover:text-white",
                pathname === "/track" && solid
                  ? "opacity-100 underline decoration-midnight decoration-2 underline-offset-[7px]"
                  : "opacity-70",
              )}
            >
              Track order
            </Link>
            <ButtonLink
              href={generalWhatsApp}
              external
              icon="whatsapp"
              size="sm"
              variant={solid ? "solid" : "outline-light"}
            >
              WhatsApp
            </ButtonLink>
          </div>

          <button
            type="button"
            onClick={() => setOpenPath(open ? null : pathname)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={cn(
              "inline-flex size-11 items-center justify-center rounded-full border border-current/25 transition-colors duration-300 lg:hidden",
              solid
                ? "hover:border-midnight hover:bg-midnight hover:text-chalk"
                : "hover:border-white hover:bg-white hover:text-midnight",
            )}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={reduce ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="fixed inset-0 z-40 overflow-y-auto bg-[radial-gradient(circle_at_85%_10%,#1f2024_0%,#0d0e10_58%)] text-chalk lg:hidden"
          >
            <div className="shell flex min-h-svh flex-col pb-10 pt-28">
              <p className="eyebrow text-mist">Menu · Ibadan, Nigeria</p>
              <nav aria-label="Mobile" className="mt-7 flex flex-col">
                {mobileLinks.map((link, index) => (
                  <motion.div
                    key={link.href}
                    initial={reduce ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + index * 0.04, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="border-b border-chalk/10"
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpenPath(null)}
                      className="flex items-baseline gap-4 py-3.5"
                    >
                      <span className="font-mono text-[0.6rem] tracking-[0.16em] text-mist">
                        {link.index}
                      </span>
                      <span className="font-display text-[2.85rem] font-semibold leading-[0.86] tracking-[-0.005em]">
                        {link.label}
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="mt-10 flex items-end justify-between gap-6">
                <div className="space-y-3">
                  <a
                    href={generalWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-chalk/80 transition-colors hover:text-white"
                  >
                    <WhatsAppIcon className="size-4" />
                    {site.phoneDisplay}
                  </a>
                  <a
                    href={site.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block font-mono text-[0.65rem] uppercase tracking-[0.18em] text-mist transition-colors hover:text-white"
                  >
                    TikTok {site.tiktokHandle}
                  </a>
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-mist">
                    {site.city}, {site.state} · RC {site.rc}
                  </p>
                </div>
                <Stamp className="size-24 text-chalk/75 sm:size-28" />
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
