"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import {
  FaLinkedinIn,
  FaEnvelope,
  FaPhone,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  // Lock background page scroll when menu is open
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;

    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = originalOverflow;
    }

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [open]);

  const menuItems = [
    {
      number: "01",
      label: "About",
      href: "#about",
    },
    {
      number: "02",
      label: "Skills",
      href: "#skills",
    },
    {
      number: "03",
      label: "Projects",
      href: "#projects",
    },
    {
      number: "04",
      label: "Contact",
      href: "#contact",
    },
  ];

  const menuContainer: Variants = {
    hidden: {},

    show: {
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.25,
      },
    },

    exit: {
      transition: {
        staggerChildren: 0.04,
        staggerDirection: -1,
      },
    },
  };

  const menuItem: Variants = {
    hidden: {
      opacity: 0,
      y: 70,
      rotate: 3,
    },

    show: {
      opacity: 1,
      y: 0,
      rotate: 0,

      transition: {
        type: "spring",
        stiffness: 100,
        damping: 14,
      },
    },

    exit: {
      opacity: 0,
      y: -30,

      transition: {
        duration: 0.2,
      },
    },
  };

  return (
    <>
      {/* =========================
          HEADER
      ========================== */}

      <nav className="fixed top-0 left-0 w-full h-[88px] px-5 md:px-10 flex items-center justify-between z-[100]">
        {/* =========================
            LOGO
        ========================== */}

        <motion.a
          href="#"
          onClick={() => setOpen(false)}
          whileHover={{ scale: 1.03 }}
          className="group relative flex items-center gap-3"
        >
          {/* DP Logo */}
          <div className="relative w-10 h-10 md:w-11 md:h-11 rounded-full bg-black text-white flex items-center justify-center overflow-hidden">
            {/* Default DP */}
            <motion.span
              initial={{ y: 0 }}
              whileHover={{ y: -45 }}
              transition={{ duration: 0.35 }}
              className="absolute text-[11px] font-black tracking-tight"
            >
              DP
            </motion.span>

            {/* Hover DP */}
            <motion.span
              initial={{ y: 45 }}
              whileHover={{ y: 0 }}
              transition={{ duration: 0.35 }}
              className="absolute text-[11px] font-black tracking-tight"
            >
              DP
            </motion.span>
          </div>

          {/* Name */}
          <div className="leading-none">
            <div className="text-[15px] md:text-[18px] font-black tracking-[-0.04em] text-black">
              DHAVAL PARMAR
            </div>

            <div className="mt-1 text-[8px] md:text-[10px] tracking-[0.25em] font-medium text-gray-500">
              GRAPHIC DESIGNER
            </div>
          </div>
        </motion.a>

        {/* =========================
            CENTER STATUS
        ========================== */}

        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-[#ff4d00] animate-pulse" />

          <span className="text-[11px] uppercase tracking-[0.3em] font-medium text-gray-500">
            Available for work
          </span>
        </div>

        {/* =========================
            MENU BUTTON
        ========================== */}

        <motion.button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.95 }}
          className="relative z-[110] group flex items-center gap-3 bg-black text-white rounded-full pl-5 pr-2 py-2 cursor-pointer"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <span className="text-[11px] uppercase tracking-[0.18em] font-semibold">
            {open ? "Close" : "Menu"}
          </span>

          {/* Animated Circle */}
          <motion.div
            animate={{
              rotate: open ? 45 : 0,
              backgroundColor: open ? "#ff4d00" : "#ffffff",
            }}
            transition={{
              duration: 0.3,
              ease: "easeInOut",
            }}
            className="w-9 h-9 rounded-full flex items-center justify-center"
          >
            <motion.span
              animate={{
                color: open ? "#ffffff" : "#000000",
              }}
              className="text-lg leading-none font-light"
            >
              +
            </motion.span>
          </motion.div>
        </motion.button>
      </nav>

      {/* =========================
          FULL SCREEN MENU
      ========================== */}

      <AnimatePresence>
        {open && (
          <>
            {/* Background */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-[80] bg-[#f2f0ea]"
            />

            {/* Animated Container */}
            <motion.div
              initial={{
                clipPath: "circle(0% at 95% 7%)",
              }}
              animate={{
                clipPath: "circle(150% at 95% 7%)",
              }}
              exit={{
                clipPath: "circle(0% at 95% 7%)",
              }}
              transition={{
                duration: 0.8,
                ease: [0.76, 0, 0.24, 1],
              }}
              className="fixed inset-0 z-[90] bg-[#f2f0ea] text-black"
            >
              {/* SCROLL CONTAINER */}
              <div className="h-dvh w-full overflow-y-auto overscroll-contain touch-pan-y">
                <div className="min-h-dvh px-6 md:px-12 pt-32 pb-10 flex flex-col">
                  {/* MENU HEADER */}
                  <div className="flex items-start justify-between mb-16">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.35em] text-gray-500 mb-3">
                        Navigation
                      </p>

                      <h2 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-[-0.07em] leading-none">
                        LET&apos;S
                        <br />
                        CREATE.
                      </h2>
                    </div>

                    <motion.div
                      initial={{
                        opacity: 0,
                        rotate: -20,
                      }}
                      animate={{
                        opacity: 1,
                        rotate: 0,
                      }}
                      transition={{
                        delay: 0.4,
                        duration: 0.5,
                      }}
                      className="hidden md:block text-[120px] lg:text-[180px] font-black tracking-[-0.12em] leading-none text-black/5"
                    >
                      DP
                    </motion.div>
                  </div>

                  {/* MENU LINKS */}
                  <motion.div
                    variants={menuContainer}
                    initial="hidden"
                    animate="show"
                    exit="exit"
                    className="border-t border-black/20"
                  >
                    {menuItems.map((item) => (
                      <motion.a
                        key={item.label}
                        href={item.href}
                        variants={menuItem}
                        onClick={() => setOpen(false)}
                        className="group flex items-center justify-between border-b border-black/20 py-6 md:py-8 cursor-pointer"
                      >
                        <div className="flex items-center gap-5 md:gap-10">
                          <span className="text-[10px] md:text-xs text-gray-400 font-medium">
                            {item.number}
                          </span>

                          <motion.span
                            whileHover={{ x: 15 }}
                            transition={{
                              type: "spring",
                              stiffness: 300,
                              damping: 20,
                            }}
                            className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-[-0.06em] leading-none"
                          >
                            {item.label}
                          </motion.span>
                        </div>

                        <motion.div
                          whileHover={{
                            rotate: 45,
                            scale: 1.15,
                          }}
                          transition={{
                            type: "spring",
                            stiffness: 300,
                          }}
                          className="w-10 h-10 md:w-14 md:h-14 rounded-full border border-black flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors duration-300 shrink-0"
                        >
                          <FaArrowUpRightFromSquare className="text-sm md:text-lg" />
                        </motion.div>
                      </motion.a>
                    ))}
                  </motion.div>

                  {/* BOTTOM SECTION */}
                  <div className="mt-auto pt-16 grid grid-cols-1 md:grid-cols-2 gap-10">
                    {/* Availability */}
                    <motion.div
                      initial={{
                        opacity: 0,
                        y: 30,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      transition={{
                        delay: 0.65,
                      }}
                    >
                      <p className="text-[10px] uppercase tracking-[0.3em] text-gray-500 mb-4">
                        Currently
                      </p>

                      <div className="flex items-center gap-3">
                        <span className="w-3 h-3 rounded-full bg-[#ff4d00] animate-pulse" />

                        <span className="text-lg md:text-xl font-semibold">
                          Available for freelance projects
                        </span>
                      </div>
                    </motion.div>

                    {/* Social */}
                    <motion.div
                      initial={{
                        opacity: 0,
                        y: 30,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      transition={{
                        delay: 0.75,
                      }}
                    >
                      <p className="text-[10px] uppercase tracking-[0.3em] text-gray-500 mb-4">
                        Connect
                      </p>

                      <div className="flex flex-wrap gap-3">
                        {/* Email */}
                        <a
                          href="mailto:parmardhaval0626@gmail.com"
                          className="flex items-center gap-3 border border-black/20 rounded-full px-5 py-3 hover:bg-black hover:text-white transition-all duration-300"
                        >
                          <FaEnvelope className="text-sm" />
                          <span className="text-sm font-medium">Email</span>
                        </a>

                        {/* LinkedIn */}
                        <a
                          href="https://www.linkedin.com/in/dhaval-parmar-284900307?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 border border-black/20 rounded-full px-5 py-3 hover:bg-black hover:text-white transition-all duration-300"
                        >
                          <FaLinkedinIn className="text-sm" />
                          <span className="text-sm font-medium">LinkedIn</span>
                        </a>

                        {/* Phone */}
                        <a
                          href="tel:+918780826085"
                          className="flex items-center gap-3 border border-black/20 rounded-full px-5 py-3 hover:bg-black hover:text-white transition-all duration-300"
                        >
                          <FaPhone className="text-sm" />
                          <span className="text-sm font-medium">Phone</span>
                        </a>
                      </div>
                    </motion.div>
                  </div>

                  {/* BACKGROUND TEXT */}
                  <div className="absolute bottom-[-30px] left-0 right-0 pointer-events-none overflow-hidden -z-10">
                    <div className="text-[22vw] font-black tracking-[-0.12em] leading-none text-black/[0.025] whitespace-nowrap">
                      DHAVAL
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
