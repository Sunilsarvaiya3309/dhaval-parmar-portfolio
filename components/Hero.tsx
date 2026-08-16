"use client";

import {
  motion,
  Variants,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import Image from "next/image";
import { scrollToId } from "./SmoothScroll";
import NavbarParticles from "./NavbarParticles";

const container: Variants = {
  hidden: {
    opacity: 0,
  },

  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.15,
    },
  },
};

const item: Variants = {
  hidden: {
    y: 50,
    opacity: 0,
  },

  show: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

export default function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, {
    stiffness: 120,
    damping: 18,
  });

  const springY = useSpring(mouseY, {
    stiffness: 120,
    damping: 18,
  });

  const rotateX = useTransform(springY, [-20, 20], [8, -8]);
  const rotateY = useTransform(springX, [-20, 20], [-8, 8]);

  const imageX = useTransform(springX, [-20, 20], [-8, 8]);
  const imageY = useTransform(springY, [-20, 20], [-5, 5]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const { innerWidth, innerHeight } = window;

    const x = e.clientX - innerWidth / 2;
    const y = e.clientY - innerHeight / 2;

    mouseX.set(x / 50);
    mouseY.set(y / 50);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen overflow-hidden bg-[#f2f0ea] text-black"
    >
      {/* =================================
          DECORATIVE BACKGROUND
      ================================== */}
      <NavbarParticles />
      {/* Orange circle */}
      <motion.div
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute -right-32 top-28 w-[350px] h-[350px] md:w-[500px] md:h-[500px] rounded-full border border-[#ff4d00]/20 pointer-events-none"
      />

      {/* Small orange dot */}
      <motion.div
        animate={{
          y: [0, -15, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[25%] right-[12%] w-3 h-3 md:w-4 md:h-4 bg-[#ff4d00] rounded-full"
      />

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, #000 1px, transparent 1px),
            linear-gradient(to bottom, #000 1px, transparent 1px)
          `,
          backgroundSize: "70px 70px",
        }}
      />

      {/* Huge background text */}
      <div className="absolute bottom-[-30px] left-0 right-0 overflow-hidden pointer-events-none select-none">
        <motion.div
          initial={{ x: "-10%" }}
          animate={{ x: "0%" }}
          transition={{
            duration: 1.5,
            ease: "easeOut",
          }}
          className="whitespace-nowrap text-[24vw] font-black tracking-[-0.12em] leading-none text-black/[0.025]"
        >
          DHAVAL
        </motion.div>
      </div>

      {/* =================================
          MAIN CONTENT
      ================================== */}

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 min-h-screen max-w-[1500px] mx-auto px-6 md:px-10 lg:px-16 pt-32 pb-28 flex items-center"
      >
        <div className="w-full grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-20 items-center">
          {/* =================================
              LEFT CONTENT
          ================================== */}

          <div className="order-2 lg:order-1">
            {/* Small Label */}
            <motion.div
              variants={item}
              className="flex items-center gap-3 mb-6"
            >
              <span className="w-10 md:w-14 h-[1px] bg-black" />

              <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] font-semibold text-gray-500">
                Graphic Designer / Visual Creator
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              variants={item}
              className="font-black uppercase tracking-[-0.08em] leading-[0.82] text-[clamp(4rem,9vw,9rem)]"
            >
              <span className="block">DHAVAL</span>

              <span className="block text-[#ff4d00]">
                PARMAR<span className="text-black">.</span>
              </span>
            </motion.h1>

            {/* Typewriter */}
            <motion.div
              variants={item}
              className="mt-8 text-xl md:text-3xl font-semibold tracking-tight"
            >
              <span className="text-gray-400">I create </span>

              <span className="text-black">
                <Typewriter
                  words={[
                    "Visual Identities",
                    "Creative Designs",
                    "Brand Experiences",
                    "Social Media Designs",
                    "Digital Experiences",
                  ]}
                  loop={0}
                  cursor
                  cursorStyle="_"
                  typeSpeed={70}
                  deleteSpeed={40}
                  delaySpeed={1400}
                />
              </span>
            </motion.div>

            {/* Description */}
            <motion.p
              variants={item}
              className="mt-6 max-w-2xl text-sm md:text-base lg:text-lg leading-relaxed text-gray-600"
            >
              I&apos;m a graphic designer with 2+ years of professional
              experience creating memorable visual identities, engaging social
              media content, logos, and digital experiences. I turn ideas into
              clean, meaningful designs that connect brands with their audience.
            </motion.p>

            {/* Buttons */}
            <motion.div variants={item} className="mt-9 flex flex-wrap gap-4">
              {/* Projects */}
              <motion.button
                onClick={() => scrollToId("projects")}
                whileHover={{
                  scale: 1.04,
                  backgroundColor: "#ff4d00",
                  color: "#ffffff",
                }}
                whileTap={{
                  scale: 0.96,
                }}
                className="group relative px-7 py-4 bg-black text-white rounded-full font-semibold text-sm overflow-hidden cursor-pointer"
              >
                <span className="relative z-10 flex items-center gap-3">
                  View My Work
                  <motion.span initial={{ x: 0 }} whileHover={{ x: 4 }}>
                    ↗
                  </motion.span>
                </span>
              </motion.button>

              {/* Contact */}
              <motion.button
                onClick={() => scrollToId("contact")}
                whileHover={{
                  scale: 1.04,
                  backgroundColor: "#000000",
                  color: "#ffffff",
                }}
                whileTap={{
                  scale: 0.96,
                }}
                className="px-7 py-4 bg-transparent border border-black/30 text-black rounded-full font-semibold text-sm cursor-pointer transition-colors"
              >
                Let&apos;s Talk
              </motion.button>
            </motion.div>

            {/* Experience */}
            {/* <motion.div
              variants={item}
              className="mt-12 flex flex-wrap items-center gap-8"
            >
              <div>
                <div className="text-2xl md:text-3xl font-black">2+</div>

                <div className="text-[9px] uppercase tracking-[0.2em] text-gray-500 mt-1">
                  Years Experience
                </div>
              </div>

              <div className="w-[1px] h-10 bg-black/20" />

              <div>
                <div className="text-2xl md:text-3xl font-black">20+</div>

                <div className="text-[9px] uppercase tracking-[0.2em] text-gray-500 mt-1">
                  Creative Projects
                </div>
              </div>

              <div className="w-[1px] h-10 bg-black/20" />

              <div>
                <div className="text-2xl md:text-3xl font-black">5+</div>

                <div className="text-[9px] uppercase tracking-[0.2em] text-gray-500 mt-1">
                  Design Tools
                </div>
              </div>
            </motion.div> */}
          </div>

          {/* =================================
              RIGHT - PROFILE IMAGE
          ================================== */}

          <motion.div
            variants={item}
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <motion.div
              style={{
                rotateX,
                rotateY,
                perspective: 1000,
              }}
              className="relative"
            >
              {/* Rotating decorative circle */}
              <motion.div
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute -inset-5 md:-inset-8 rounded-full border border-dashed border-black/20"
              />

              {/* Orange offset frame */}
              <motion.div
                style={{
                  x: imageX,
                  y: imageY,
                }}
                animate={{
                  rotate: [2, -2, 2],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute inset-0 translate-x-4 translate-y-4 md:translate-x-6 md:translate-y-6 rounded-[40px] bg-[#ff4d00]"
              />

              {/* Image container */}
              <motion.div
                whileHover={{
                  scale: 1.025,
                }}  
                transition={{
                  type: "spring",
                  stiffness: 200,
                  damping: 18,
                }}
                className="relative w-[270px] h-[340px] sm:w-[330px] sm:h-[410px] md:w-[390px] md:h-[480px] rounded-[40px] overflow-hidden bg-black shadow-2xl"
              >
                <Image
                  src="/profile/dhaval.jpeg"
                  alt="Dhaval Parmar - Graphic Designer"
                  fill
                  priority
                  sizes="(max-width: 640px) 270px, (max-width: 768px) 330px, 390px"
                  className="object-cover grayscale-[15%]"
                />

                {/* Image overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

                {/* Image label */}
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                  <div className="bg-white/90 backdrop-blur-sm rounded-full px-4 py-2">
                    <span className="text-[9px] uppercase tracking-[0.2em] font-bold">
                      Creative Mind
                    </span>
                  </div>

                  <div className="w-10 h-10 rounded-full bg-[#ff4d00] text-white flex items-center justify-center font-bold">
                    DP
                  </div>
                </div>
              </motion.div>

              {/* Floating badge */}
                {/* <motion.div
                  animate={{
                    y: [0, -12, 0],
                    rotate: [0, 3, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute -left-8 md:-left-14 bottom-10 bg-black text-white rounded-full w-24 h-24 md:w-32 md:h-32 flex flex-col items-center justify-center shadow-xl"
                >
                  <span className="text-[8px] md:text-[9px] uppercase tracking-[0.2em] text-gray-400">
                    Design
                  </span>

                  <span className="text-lg md:text-2xl font-black">DP</span>
                </motion.div> */}

              {/* Orange dot */}
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
                className="absolute -right-4 top-12 w-5 h-5 md:w-7 md:h-7 rounded-full bg-[#ff4d00]"
              />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* =================================
          SCROLL INDICATOR
      ================================== */}

      <motion.div
        initial={{
          opacity: 0,
          y: 20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          delay: 1.5,
          duration: 0.6,
        }}
        className="absolute bottom-8 left-6 md:left-10 flex items-center gap-3"
      >
        <div className="w-8 h-12 rounded-full border border-black/20 flex justify-center pt-2">
          <motion.div
            animate={{
              y: [0, 12, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
            }}
            className="w-1 h-2 rounded-full bg-black"
          />
        </div>

        <span className="hidden sm:block text-[9px] uppercase tracking-[0.3em] text-gray-400">
          Scroll to explore
        </span>
      </motion.div>

      {/* Page number */}
      <div className="absolute bottom-8 right-6 md:right-10 text-[10px] uppercase tracking-[0.25em] text-gray-400">
        01 / 04
      </div>
    </section>
  );
}
