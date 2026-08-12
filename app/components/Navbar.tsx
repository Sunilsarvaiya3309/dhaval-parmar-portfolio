"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { navLinks, profile } from "../data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);  
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter(Boolean) as Element[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-ink/70 backdrop-blur-lg border-b border-ink-line"
            : "bg-transparent"
        }`}
      >
        <nav className="container-x flex items-center justify-between py-5">
          <a
            href="#home"
            className="focus-ring font-display text-lg font-semibold tracking-tight"
          >
            DP<span className="text-signal">.</span>
            <span className="ml-2 hidden text-xs uppercase tracking-[0.3em] text-mute sm:inline">
              {profile.name}
            </span>
          </a>

          <ul className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`link-underline focus-ring font-body text-sm uppercase tracking-wide transition-colors ${
                    active === link.href ? "text-signal" : "text-paper/80"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <a
              href="#contact"
              className="focus-ring hidden items-center gap-1 rounded-full border border-signal px-5 py-2 font-display text-xs uppercase tracking-widest text-signal transition-colors hover:bg-signal hover:text-ink md:inline-flex"
            >
              Let&apos;s Talk <ArrowUpRight size={14} />
            </a>
            <button
              aria-label="Toggle menu"
              onClick={() => setOpen(true)}
              className="focus-ring lg:hidden"
            >
              <Menu />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[95] flex flex-col bg-ink"
          >
            <div className="container-x flex items-center justify-between py-5">
              <span className="font-display text-lg font-semibold">
                DP<span className="text-signal">.</span>
              </span>
              <button
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="focus-ring"
              >
                <X />
              </button>
            </div>
            <ul className="container-x flex flex-1 flex-col justify-center gap-2">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.5 }}
                >
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="focus-ring font-display text-4xl font-semibold uppercase text-paper transition-colors hover:text-signal sm:text-6xl"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="container-x flex flex-col gap-2 pb-10 text-mute">
              <a href={profile.emailHref} className="focus-ring">
                {profile.email}
              </a>
              <a href={profile.phoneHref} className="focus-ring">
                {profile.phone}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
