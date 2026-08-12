"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { FiArrowUpRight, FiMessageCircle } from "react-icons/fi";

const ORANGE = "#FF4D00";
const BLACK = "#050505";
const CREAM = "#F5F3EE";
const GRAY = "#687386";
const BORDER = "#D9D6CF";
const GREEN = "#22C55E";

export default function WhatsAppButton() {
  const [isHovered, setIsHovered] = useState(false);

  const handleWhatsApp = () => {
    const phoneNumber = "918780826085";

    const message = `Hello Dhaval,

I found your portfolio and would like to discuss a design project with you.

I'm interested in:
• Logo Design
• Branding
• Social Media Design
• Creative Design

Please let me know when you're available to discuss.

Thank you!`;

    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message,
    )}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className="
        fixed
        right-4
        sm:right-7
        md:right-8
        bottom-6
        sm:bottom-8
        z-[100]
      "
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* =====================================================
          DESKTOP HOVER CARD
      ===================================================== */}

      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{
              opacity: 0,
              x: 25,
              scale: 0.94,
            }}
            animate={{
              opacity: 1,
              x: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              x: 20,
              scale: 0.94,
            }}
            transition={{
              duration: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              absolute
              right-[76px]
              bottom-0
              w-[285px]
              sm:w-[320px]
              hidden
              sm:block
            "
          >
            {/* CARD */}

            <div
              className="
                relative
                overflow-hidden
                rounded-[24px]
                p-5
                shadow-[0_20px_60px_rgba(0,0,0,0.14)]
              "
              style={{
                backgroundColor: CREAM,
                border: `1px solid ${BORDER}`,
              }}
            >
              {/* Decorative orange glow */}

              <div
                className="
                  absolute
                  -top-16
                  -right-16
                  w-32
                  h-32
                  rounded-full
                  blur-3xl
                  opacity-20
                "
                style={{
                  backgroundColor: ORANGE,
                }}
              />

              {/* Top row */}

              <div className="relative flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  {/* Online indicator */}

                  <span className="relative flex w-3 h-3">
                    <span
                      className="
                        absolute
                        inline-flex
                        w-full
                        h-full
                        rounded-full
                        opacity-60
                        animate-ping
                      "
                      style={{
                        backgroundColor: GREEN,
                      }}
                    />

                    <span
                      className="
                        relative
                        inline-flex
                        w-3
                        h-3
                        rounded-full
                      "
                      style={{
                        backgroundColor: GREEN,
                      }}
                    />
                  </span>

                  <div>
                    <p
                      className="
                        text-[10px]
                        uppercase
                        tracking-[0.25em]
                        font-bold
                      "
                      style={{
                        color: GREEN,
                      }}
                    >
                      Online
                    </p>

                    <p
                      className="
                        text-xs
                        font-medium
                      "
                      style={{
                        color: GRAY,
                      }}
                    >
                      Available for work
                    </p>
                  </div>
                </div>

                {/* Small WhatsApp icon */}

                <div
                  className="
                    w-9
                    h-9
                    rounded-full
                    flex
                    items-center
                    justify-center
                  "
                  style={{
                    backgroundColor: `${GREEN}15`,
                    color: GREEN,
                  }}
                >
                  <FaWhatsapp className="text-lg" />
                </div>
              </div>

              {/* Divider */}

              <div
                className="w-full h-px mb-4"
                style={{
                  backgroundColor: BORDER,
                }}
              />

              {/* Main content */}

              <div className="relative">
                <p
                  className="
                    text-[10px]
                    uppercase
                    tracking-[0.25em]
                    font-bold
                    mb-2
                  "
                  style={{
                    color: ORANGE,
                  }}
                >
                  Let's talk
                </p>

                <h3
                  className="
                    text-xl
                    font-black
                    leading-tight
                    tracking-tight
                  "
                  style={{
                    color: BLACK,
                  }}
                >
                  Have a project
                  <br />
                  <span style={{ color: ORANGE }}>in mind?</span>
                </h3>

                <p
                  className="
                    text-xs
                    leading-relaxed
                    mt-3
                    max-w-[250px]
                  "
                  style={{
                    color: GRAY,
                  }}
                >
                  Let's discuss your logo, branding, social media or creative
                  design project.
                </p>
              </div>

              {/* CTA */}

              <motion.button
                type="button"
                onClick={handleWhatsApp}
                whileHover={{
                  scale: 1.02,
                }}
                whileTap={{
                  scale: 0.97,
                }}
                className="
                  relative
                  w-full
                  mt-5
                  rounded-full
                  px-4
                  py-3
                  flex
                  items-center
                  justify-center
                  gap-2
                  text-sm
                  font-bold
                  cursor-pointer
                  overflow-hidden
                "
                style={{
                  backgroundColor: BLACK,
                  color: "white",
                }}
              >
                <FaWhatsapp
                  className="text-lg"
                  style={{
                    color: GREEN,
                  }}
                />
                Start Conversation
                <FiArrowUpRight className="text-base" />
              </motion.button>

              {/* Card arrow */}

              <div
                className="
                  absolute
                  right-[-7px]
                  bottom-7
                  w-4
                  h-4
                  rotate-45
                "
                style={{
                  backgroundColor: CREAM,
                  borderTop: `1px solid ${BORDER}`,
                  borderRight: `1px solid ${BORDER}`,
                }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =====================================================
          MOBILE MINI TOOLTIP
      ===================================================== */}

      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{
              opacity: 0,
              y: 10,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: 10,
            }}
            className="
              absolute
              right-0
              bottom-[76px]
              sm:hidden
              whitespace-nowrap
            "
          >
            <div
              className="
                flex
                items-center
                gap-2
                rounded-full
                px-4
                py-2.5
                shadow-lg
              "
              style={{
                backgroundColor: CREAM,
                border: `1px solid ${BORDER}`,
              }}
            >
              <span
                className="
                  w-2
                  h-2
                  rounded-full
                "
                style={{
                  backgroundColor: GREEN,
                }}
              />

              <span
                className="
                  text-xs
                  font-bold
                "
                style={{
                  color: BLACK,
                }}
              >
                Available for work
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =====================================================
          MAIN WHATSAPP BUTTON
      ===================================================== */}

      <motion.button
        type="button"
        onClick={handleWhatsApp}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{
          scale: 1.08,
        }}
        whileTap={{
          scale: 0.92,
        }}
        className="
          relative
          w-[66px]
          h-[66px]
          sm:w-[70px]
          sm:h-[70px]
          rounded-full
          flex
          items-center
          justify-center
          cursor-pointer
          shadow-[0_15px_40px_rgba(0,0,0,0.2)]
        "
        style={{
          backgroundColor: BLACK,
        }}
        aria-label="Contact Dhaval on WhatsApp"
      >
        {/* Outer animated ring */}

        <motion.div
          className="
            absolute
            inset-[-5px]
            rounded-full
            border
          "
          style={{
            borderColor: `${ORANGE}70`,
          }}
          animate={{
            scale: [1, 1.12, 1],
            opacity: [0.8, 0.15, 0.8],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Inner circle */}

        <motion.div
          className="
            relative
            z-10
            w-[52px]
            h-[52px]
            sm:w-[56px]
            sm:h-[56px]
            rounded-full
            flex
            items-center
            justify-center
          "
          style={{
            backgroundColor: ORANGE,
          }}
          animate={{
            backgroundColor: isHovered ? GREEN : ORANGE,
          }}
          transition={{
            duration: 0.25,
          }}
        >
          <motion.div
            animate={{
              rotate: isHovered ? -8 : 0,
            }}
            transition={{
              duration: 0.25,
            }}
          >
            <FaWhatsapp className="text-white text-[28px] sm:text-[30px]" />
          </motion.div>
        </motion.div>

        {/* Online status dot */}

        <span
          className="
            absolute
            z-30
            top-0
            right-0
            w-5
            h-5
            rounded-full
            flex
            items-center
            justify-center
          "
          style={{
            backgroundColor: CREAM,
          }}
        >
          <span
            className="
              w-3
              h-3
              rounded-full
            "
            style={{
              backgroundColor: GREEN,
            }}
          />
        </span>
      </motion.button>
    </div>
  );
}
