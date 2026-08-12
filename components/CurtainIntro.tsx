"use client";

import { useEffect, useState } from "react";
import { motion, Variants, easeInOut } from "framer-motion";

// ==========================================
// CONFIG
// ==========================================

const pathStrokeDuration = 0.5;
const pathDelay = 0.3;
const totalPaths = 13;

const totalDuration = pathStrokeDuration + pathDelay * (totalPaths - 1) + 0.4;

// ==========================================
// TEXT ANIMATION
// ==========================================

const textVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 15,
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      delay: totalDuration,
      duration: 0.6,
      ease: easeInOut,
    },
  },
};

// ==========================================
// COMPONENT
// ==========================================

export default function CurtainIntro({ onFinish }: { onFinish: () => void }) {
  const [showCurtain, setShowCurtain] = useState(false);

  useEffect(() => {
    // Start curtain reveal
    const showTimer = setTimeout(() => {
      setShowCurtain(true);
    }, 900);

    // Finish intro
    const finishTimer = setTimeout(() => {
      onFinish();
    }, 6000);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(finishTimer);
    };
  }, [onFinish]);

  // ==========================================
  // SVG STROKE ANIMATION
  // ==========================================

  const strokeVariants: Variants = {
    hidden: {
      pathLength: 0,
      opacity: 0,
    },

    visible: {
      pathLength: 1,
      opacity: 1,

      transition: {
        duration: 2.8,
        ease: [0.42, 0, 0.58, 1],
      },
    },
  };

  return (
    <>
      {/* ========================================
          CURTAIN
      ========================================= */}

      {showCurtain && (
        <motion.div
          className="fixed inset-0 bg-[#f2f0ea] z-[999]"
          initial={{
            scaleY: 1,
          }}
          animate={{
            scaleY: 0,
          }}
          transition={{
            duration: 1.2,
            ease: easeInOut,
          }}
          style={{
            transformOrigin: "top",
          }}
        />
      )}

      {/* ========================================
          INTRO CONTENT
      ========================================= */}

      <motion.div
        className="fixed inset-0 z-[998] flex flex-col justify-center items-center gap-5 sm:gap-7 pointer-events-none px-5 text-center bg-[#f2f0ea]"
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          duration: 0.5,
          delay: 0.3,
        }}
      >
        {/* ======================================
            TOP LABEL
        ======================================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: -15,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
            delay: 0.5,
          }}
          className="flex items-center gap-3"
        >
          <span className="w-8 sm:w-12 h-[1px] bg-black/30" />

          <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.35em] text-gray-500 font-semibold">
            Creative Portfolio
          </span>

          <span className="w-8 sm:w-12 h-[1px] bg-black/30" />
        </motion.div>

        {/* ======================================
            DHAVAL PARMAR SVG
        ======================================= */}

        <motion.svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 800 180"
          className="w-full max-w-[20rem] sm:max-w-[34rem] md:max-w-[45rem] h-auto"
        >
          {/* Gradient */}
          <defs>
            <linearGradient
              id="dhavalGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#111111" />

              <stop offset="55%" stopColor="#111111" />

              <stop offset="100%" stopColor="#ff4d00" />
            </linearGradient>
          </defs>

          {/* Main Name */}
          <motion.text
            x="50%"
            y="115"
            fontFamily="Arial, Helvetica, sans-serif"
            fontSize="72"
            fontWeight="900"
            letterSpacing="-3"
            fill="transparent"
            stroke="url(#dhavalGradient)"
            strokeWidth="2"
            textAnchor="middle"
            initial="hidden"
            animate="visible"
            variants={strokeVariants}
            style={{
              filter: "drop-shadow(0 0 8px rgba(255,77,0,0.18))",
            }}
          >
            DHAVAL PARMAR
          </motion.text>
        </motion.svg>

        {/* ======================================
            JOB TITLE
        ======================================= */}

        <motion.div
          variants={textVariants}
          initial="hidden"
          animate="visible"
          className="flex items-center gap-3"
        >
          <span className="w-2 h-2 rounded-full bg-[#ff4d00]" />

          <h1 className="text-black text-base sm:text-xl md:text-2xl font-semibold tracking-[0.12em] uppercase">
            Graphic Designer
          </h1>

          <span className="w-2 h-2 rounded-full bg-[#ff4d00]" />
        </motion.div>

        {/* ======================================
            DESCRIPTION
        ======================================= */}

        <motion.p
          variants={textVariants}
          initial="hidden"
          animate="visible"
          className="max-w-xs sm:max-w-md text-xs sm:text-sm text-gray-500 leading-relaxed"
        >
          Visual identities · Branding · Digital Design · Social Media
        </motion.p>

        {/* ======================================
            PROGRESS
        ======================================= */}

        <div className="flex flex-col items-center mt-5 w-full max-w-[250px] sm:max-w-sm">
          {/* Percentage */}
          <div className="flex items-center justify-between w-full mb-2">
            <span className="text-[8px] uppercase tracking-[0.3em] text-gray-400">
              Loading portfolio
            </span>

            <span className="text-[8px] uppercase tracking-[0.2em] text-gray-400">
              2026
            </span>
          </div>

          {/* Progress Track */}
          <div className="w-full h-[3px] bg-black/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-[#ff4d00] origin-left rounded-full"
              initial={{
                scaleX: 0,
              }}
              animate={{
                scaleX: 1,
              }}
              transition={{
                duration: totalDuration,
                ease: easeInOut,
              }}
            />
          </div>
        </div>

        {/* ======================================
            BOTTOM MARK
        ======================================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: 15,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 1.2,
            duration: 0.5,
          }}
          className="absolute bottom-7 flex items-center gap-3"
        >
          <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-[9px] font-black">
            DP
          </div>

          <span className="text-[9px] uppercase tracking-[0.25em] text-gray-400">
            Dhaval Parmar
          </span>
        </motion.div>
      </motion.div>

      {/* ========================================
          DECORATIVE ELEMENTS
      ========================================= */}

      {/* Top-right orange circle */}
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.5,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        transition={{
          delay: 0.8,
          duration: 0.8,
        }}
        className="fixed top-10 right-8 sm:right-14 w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-[#ff4d00] z-[999] pointer-events-none"
      />

      {/* Bottom-left decorative line */}
      <motion.div
        initial={{
          scaleX: 0,
        }}
        animate={{
          scaleX: 1,
        }}
        transition={{
          delay: 0.7,
          duration: 0.8,
        }}
        className="fixed bottom-10 left-8 sm:left-14 w-12 sm:w-20 h-[1px] bg-black/20 origin-left z-[999] pointer-events-none"
      />
    </>
  );
}
