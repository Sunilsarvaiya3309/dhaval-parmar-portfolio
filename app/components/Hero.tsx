"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import SplitText from "./SplitText";
import { profile } from "../data";

const floatCards = [
  { label: "2+ Years Experience", pos: "top-6 -left-4 md:-left-10" },
  { label: "1300+ Clients", pos: "bottom-24 -right-4 md:-right-10" },
  { label: "Graphic Design", pos: "bottom-0 left-2 md:left-6" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-32 pb-20"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/3 h-[36rem] w-[36rem] rounded-full bg-signal/10 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[28rem] w-[28rem] rounded-full bg-coral/10 blur-[110px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:64px_64px]" />
      </div>

      <div className="container-x grid items-center gap-16 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-ink-line px-4 py-2 font-display text-xs uppercase tracking-[0.3em] text-signal"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-signal" />
            Available for Creative Projects
          </motion.p>

          <h1 className="font-display font-semibold uppercase leading-[0.92] tracking-tight text-paper text-[15vw] sm:text-[10vw] lg:text-[6vw]">
            <SplitText text="Dhaval" by="char" delay={0.3} stagger={0.04} />
            <br />
            <SplitText
              text="Parmar"
              by="char"
              delay={0.3 + profile.firstName.length * 0.04 + 0.1}
              stagger={0.04}
              className="text-outline"
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }}
            className="mt-6 font-display text-lg uppercase tracking-widest text-signal sm:text-xl"
          >
            {profile.role}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.25 }}
            className="mt-6 max-w-md font-body text-base leading-relaxed text-mute"
          >
            {profile.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.4 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a
              href="#portfolio"
              className="focus-ring inline-flex items-center gap-2 rounded-full bg-signal px-7 py-4 font-display text-sm uppercase tracking-widest text-ink transition-transform hover:scale-105"
            >
              View My Work <ArrowUpRight size={16} />
            </a>
            <a
              href="#contact"
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-ink-line px-7 py-4 font-display text-sm uppercase tracking-widest text-paper transition-colors hover:border-signal hover:text-signal"
            >
              Let&apos;s Work Together
            </a>
          </motion.div>
        </div>

        <div className="relative mx-auto w-full max-w-sm">
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)", scale: 1.1 }}
            animate={{ clipPath: "inset(0 0 0% 0)", scale: 1 }}
            transition={{ duration: 1.1, delay: 0.4, ease: [0.76, 0, 0.24, 1] }}
            className="relative aspect-[4/5] overflow-hidden rounded-[3rem] rounded-tr-none border border-ink-line bg-ink-soft"
          >
            <Image
              src="/images/portrait/dhaval.jpg"
              alt="Portrait of Dhaval Parmar"
              fill
              priority
              sizes="(max-width: 768px) 80vw, 400px"
              className="object-cover object-top grayscale-[10%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
          </motion.div>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full border border-dashed border-signal/50"
          />

          {floatCards.map((card, i) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: 1.6 + i * 0.15 }}
              className={`absolute ${card.pos} rounded-2xl border border-ink-line bg-ink-soft/90 px-4 py-3 font-display text-xs uppercase tracking-wider text-paper shadow-xl backdrop-blur`}
            >
              {card.label}
            </motion.div>
          ))}
        </div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="focus-ring absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-mute sm:flex"
      >
        <span className="font-display text-[10px] uppercase tracking-[0.4em]">
          Scroll to Explore
        </span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        >
          <ArrowDown size={16} />
        </motion.span>
      </motion.a>
    </section>
  );
}
