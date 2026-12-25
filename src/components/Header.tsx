"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { BrandLogo } from "./BrandLogo";
import { CloseIcon, MenuIcon } from "./Icons";
import { mainNav } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-ink px-5 py-2 text-center text-xs text-cream/80">
        This domain &amp; project is for sale.{" "}
        <a
          href="https://www.ofaba.com/contact"
          target="_blank"
          rel="noopener"
          className="font-semibold text-gold-light underline underline-offset-2 hover:text-cream"
        >
          Contact us
        </a>
      </div>
      <div className="border-b border-ink/5 bg-cream/90 backdrop-blur-md">
        <div className="mx-auto grid max-w-site grid-cols-[1fr_auto_1fr] items-center px-5 py-4 lg:px-8">
          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {mainNav.slice(0, 4).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-xs uppercase tracking-[0.22em] transition-colors hover:text-gold-dark ${
                  pathname === item.href ? "text-gold-dark" : "text-ink/70"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="justify-self-start text-ink lg:hidden"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>

          <Link href="/" aria-label="LEA Jewels home" className="justify-self-center">
            <BrandLogo variant="light" />
          </Link>

          <div className="flex items-center justify-end gap-6">
            <Link
              href="/guides"
              className="hidden text-xs uppercase tracking-[0.22em] text-ink/70 transition-colors hover:text-gold-dark lg:inline"
            >
              Guides
            </Link>
            <Link
              href="/#edit"
              className="border border-ink/80 px-4 py-2 text-[10px] uppercase tracking-[0.25em] text-ink transition-colors hover:bg-ink hover:text-cream"
            >
              Shop the edit
            </Link>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              aria-label="Mobile"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden border-t border-ink/5 lg:hidden"
            >
              <ul className="px-5 py-4">
                {mainNav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="block py-3 font-serif text-2xl text-ink">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
