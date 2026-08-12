"use client";

import { motion } from "framer-motion";
import {
  FiArrowUpRight,
  FiMail,
  FiLinkedin,
  FiArrowUp,
  FiMapPin,
} from "react-icons/fi";
import { FaInstagram } from "react-icons/fa6";

const ORANGE = "#FF4D00";
const BLACK = "#050505";
const CREAM = "#F5F3EE";
const GRAY = "#687386";
const BORDER = "#D9D6CF";

export default function CyberFooter() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer
      className="relative overflow-hidden"
      style={{
        backgroundColor: CREAM,
        color: BLACK,
      }}
    >
      {/* =====================================================
          SOFT ORANGE GLOW
      ===================================================== */}

      <motion.div
        className="
          pointer-events-none
          absolute
          -right-40
          -top-40
          w-[420px]
          h-[420px]
          rounded-full
          blur-[120px]
        "
        style={{
          backgroundColor: ORANGE,
        }}
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.04, 0.08, 0.04],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="
          pointer-events-none
          absolute
          -left-48
          bottom-[-220px]
          w-[420px]
          h-[420px]
          rounded-full
          blur-[120px]
        "
        style={{
          backgroundColor: ORANGE,
        }}
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.02, 0.05, 0.02],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* =====================================================
          MAIN CONTAINER
      ===================================================== */}

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
        {/* =====================================================
            TOP CONTACT SECTION
        ===================================================== */}

        <section className="py-20 md:py-28">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-14 lg:gap-24 items-end">
            {/* LEFT SIDE */}

            <motion.div
              initial={{
                opacity: 0,
                x: -70,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
                amount: 0.3,
              }}
              transition={{
                duration: 0.9,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {/* SMALL LABEL */}

              <motion.div
                initial={{
                  opacity: 0,
                  x: -20,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: 0.15,
                  duration: 0.6,
                }}
                className="flex items-center gap-4 mb-7"
              >
                <span
                  className="w-10 h-[2px]"
                  style={{
                    backgroundColor: ORANGE,
                  }}
                />

                <span
                  className="
                    text-[11px]
                    md:text-xs
                    uppercase
                    tracking-[0.32em]
                    font-bold
                  "
                  style={{
                    color: GRAY,
                  }}
                >
                  Get in touch
                </span>
              </motion.div>

              {/* MAIN TITLE */}

              <h2
                className="
                  text-[clamp(4rem,10vw,8.5rem)]
                  leading-[0.78]
                  font-black
                  uppercase
                  tracking-[-0.075em]
                "
              >
                LET'S
                <br />
                <motion.span
                  style={{
                    color: ORANGE,
                  }}
                  initial={{
                    opacity: 0,
                    x: -30,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    delay: 0.25,
                    duration: 0.8,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  CREATE.
                </motion.span>
              </h2>

              {/* SMALL ORANGE DETAIL */}

              <motion.div
                initial={{
                  width: 0,
                }}
                whileInView={{
                  width: 90,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: 0.7,
                  duration: 0.7,
                }}
                className="h-[3px] mt-8"
                style={{
                  backgroundColor: ORANGE,
                }}
              />
            </motion.div>

            {/* RIGHT SIDE */}

            <motion.div
              initial={{
                opacity: 0,
                x: 70,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
                amount: 0.3,
              }}
              transition={{
                duration: 0.9,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="lg:max-w-xl lg:ml-auto"
            >
              <p
                className="
                  text-base
                  md:text-xl
                  leading-[1.7]
                  mb-8
                "
                style={{
                  color: GRAY,
                }}
              >
                I'm a graphic designer and visual creator focused on building
                memorable identities, engaging social visuals, and meaningful
                digital experiences.
              </p>

              {/* EMAIL */}

              <motion.a
                href="mailto:parmardhaval0626@gmail.com"
                whileHover={{
                  x: 8,
                }}
                className="
                  group
                  inline-flex
                  items-center
                  gap-3
                  text-sm
                  md:text-lg
                  font-bold
                  pb-3
                  relative
                "
              >
                <span>parmardhaval0626@gmail.com</span>

                <FiArrowUpRight
                  className="
                    text-xl
                    group-hover:translate-x-1
                    group-hover:-translate-y-1
                    transition-transform
                  "
                  style={{
                    color: ORANGE,
                  }}
                />

                {/* Animated underline */}

                <span
                  className="
                    absolute
                    left-0
                    bottom-0
                    w-full
                    h-[2px]
                    origin-left
                    scale-x-100
                    group-hover:scale-x-0
                    transition-transform
                    duration-300
                  "
                  style={{
                    backgroundColor: ORANGE,
                  }}
                />

                <span
                  className="
                    absolute
                    left-0
                    bottom-0
                    w-0
                    h-[2px]
                    group-hover:w-full
                    transition-all
                    duration-500
                  "
                  style={{
                    backgroundColor: BLACK,
                  }}
                />
              </motion.a>
            </motion.div>
          </div>
        </section>

        {/* =====================================================
            INFORMATION SECTION
        ===================================================== */}

        <section
          className="
            py-10
            md:py-14
            border-t
            border-b
          "
          style={{
            borderColor: BORDER,
          }}
        >
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-10">
            {/* BRAND */}

            <motion.div
              initial={{
                opacity: 0,
                y: 35,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.7,
              }}
            >
              <div className="flex items-center gap-4 mb-5">
                <motion.div
                  whileHover={{
                    rotate: -8,
                    scale: 1.08,
                  }}
                  className="
                    w-11
                    h-11
                    rounded-full
                    flex
                    items-center
                    justify-center
                    text-xs
                    font-black
                    shrink-0
                  "
                  style={{
                    backgroundColor: BLACK,
                    color: CREAM,
                  }}
                >
                  DP
                </motion.div>

                <div>
                  <h3 className="text-sm font-black tracking-tight">
                    DHAVAL PARMAR
                  </h3>

                  <p
                    className="
                      text-[9px]
                      uppercase
                      tracking-[0.28em]
                      font-bold
                      mt-1
                    "
                    style={{
                      color: GRAY,
                    }}
                  >
                    Graphic Designer
                  </p>
                </div>
              </div>

              <p
                className="
                  text-sm
                  leading-7
                  max-w-xs
                "
                style={{
                  color: GRAY,
                }}
              >
                Turning ideas into clean, expressive and meaningful visual
                experiences.
              </p>
            </motion.div>

            {/* SERVICES */}

            <motion.div
              initial={{
                opacity: 0,
                y: 35,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.7,
                delay: 0.1,
              }}
            >
              <p
                className="
                  text-[10px]
                  uppercase
                  tracking-[0.3em]
                  font-black
                  mb-6
                "
                style={{
                  color: ORANGE,
                }}
              >
                Services
              </p>

              <ul className="space-y-3">
                {[
                  "Brand Identity",
                  "Logo Design",
                  "Social Media Design",
                  "Creative Design",
                ].map((item, index) => (
                  <motion.li
                    key={item}
                    initial={{
                      opacity: 0,
                      x: -10,
                    }}
                    whileInView={{
                      opacity: 1,
                      x: 0,
                    }}
                    viewport={{
                      once: true,
                    }}
                    transition={{
                      delay: 0.15 + index * 0.06,
                    }}
                    whileHover={{
                      x: 5,
                      color: ORANGE,
                    }}
                    className="
                      text-sm
                      cursor-default
                      transition-colors
                    "
                    style={{
                      color: GRAY,
                    }}
                  >
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* EXPERTISE */}

            <motion.div
              initial={{
                opacity: 0,
                y: 35,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.7,
                delay: 0.2,
              }}
            >
              <p
                className="
                  text-[10px]
                  uppercase
                  tracking-[0.3em]
                  font-black
                  mb-6
                "
                style={{
                  color: ORANGE,
                }}
              >
                Expertise
              </p>

              <ul className="space-y-3">
                {[
                  "Visual Communication",
                  "Art Direction",
                  "Digital Experiences",
                  "Content Design",
                ].map((item, index) => (
                  <motion.li
                    key={item}
                    initial={{
                      opacity: 0,
                      x: -10,
                    }}
                    whileInView={{
                      opacity: 1,
                      x: 0,
                    }}
                    viewport={{
                      once: true,
                    }}
                    transition={{
                      delay: 0.2 + index * 0.06,
                    }}
                    whileHover={{
                      x: 5,
                      color: ORANGE,
                    }}
                    className="
                      text-sm
                      cursor-default
                      transition-colors
                    "
                    style={{
                      color: GRAY,
                    }}
                  >
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* AVAILABILITY */}

            <motion.div
              initial={{
                opacity: 0,
                y: 35,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.7,
                delay: 0.3,
              }}
            >
              <p
                className="
                  text-[10px]
                  uppercase
                  tracking-[0.3em]
                  font-black
                  mb-6
                "
                style={{
                  color: ORANGE,
                }}
              >
                Availability
              </p>

              <div className="flex items-center gap-3 mb-4">
                {/* ONLINE DOT */}

                <span className="relative flex w-3 h-3">
                  <span
                    className="
                      absolute
                      inset-0
                      rounded-full
                      animate-ping
                      opacity-50
                    "
                    style={{
                      backgroundColor: "#22C55E",
                    }}
                  />

                  <span
                    className="
                      relative
                      w-3
                      h-3
                      rounded-full
                    "
                    style={{
                      backgroundColor: "#22C55E",
                    }}
                  />
                </span>

                <span className="text-sm font-bold">Available for work</span>
              </div>

              <div
                className="
                  flex
                  items-center
                  gap-2
                  text-sm
                "
                style={{
                  color: GRAY,
                }}
              >
                <FiMapPin
                  className="text-base"
                  style={{
                    color: ORANGE,
                  }}
                />
                Ahmedabad, India
              </div>
            </motion.div>
          </div>
        </section>

        {/* =====================================================
            BOTTOM BAR
        ===================================================== */}

        <motion.div
          initial={{
            opacity: 0,
          }}
          whileInView={{
            opacity: 1,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.8,
          }}
          className="
            py-7
            flex
            flex-col
            md:flex-row
            items-center
            justify-between
            gap-6
          "
        >
          {/* COPYRIGHT */}

          <div
            className="
              text-xs
              text-center
              md:text-left
              order-3
              md:order-1
            "
            style={{
              color: GRAY,
            }}
          >
            © {currentYear} Dhaval Parmar
            <span className="mx-2">·</span>
            Graphic Designer
            <span className="mx-2">·</span>
            Visual Creator
          </div>

          {/* SOCIAL ICONS */}

          <div
            className="
              flex
              items-center
              gap-5
              order-2
            "
          >
            {/* LINKEDIN */}

            <motion.a
              href="https://www.linkedin.com/in/dhaval-parmar-284900307"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Dhaval Parmar on LinkedIn"
              whileHover={{
                y: -5,
                color: ORANGE,
              }}
              whileTap={{
                scale: 0.9,
              }}
              className="
                text-xl
                transition-colors
              "
              style={{
                color: BLACK,
              }}
            >
              <FiLinkedin />
            </motion.a>

            {/* EMAIL */}

            <motion.a
              href="mailto:parmardhaval0626@gmail.com"
              aria-label="Email Dhaval Parmar"
              whileHover={{
                y: -5,
                color: ORANGE,
              }}
              whileTap={{
                scale: 0.9,
              }}
              className="
                text-xl
                transition-colors
              "
              style={{
                color: BLACK,
              }}
            >
              <FiMail />
            </motion.a>

            {/* =================================================
                INSTAGRAM

                Add your Instagram URL and uncomment this block.
            ================================================= */}

            {/*
            <motion.a
              href="YOUR_INSTAGRAM_URL"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Dhaval Parmar on Instagram"
              whileHover={{
                y: -5,
                color: ORANGE,
              }}
              whileTap={{
                scale: 0.9,
              }}
              className="
                text-xl
                transition-colors
              "
              style={{
                color: BLACK,
              }}
            >
              <FaInstagram />
            </motion.a>
            */}

            {/* BACK TO TOP */}

            <motion.button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              whileHover={{
                y: -5,
                backgroundColor: ORANGE,
                color: CREAM,
              }}
              whileTap={{
                scale: 0.9,
              }}
              className="
                ml-3
                w-11
                h-11
                rounded-full
                flex
                items-center
                justify-center
                cursor-pointer
                transition-colors
              "
              style={{
                backgroundColor: BLACK,
                color: CREAM,
              }}
            >
              <FiArrowUp className="text-lg" />
            </motion.button>
          </div>
        </motion.div>

        {/* =====================================================
            LARGE BRAND WORD
        ===================================================== */}

        <div
          className="
            relative
            h-[90px]
            md:h-[145px]
            overflow-hidden
            pointer-events-none
            select-none
          "
        >
          <motion.div
            initial={{
              opacity: 0,
              x: -100,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 1.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              absolute
              left-[-5px]
              bottom-[-5px]
              text-[24vw]
              md:text-[17vw]
              leading-[0.65]
              font-black
              uppercase
              tracking-[-0.09em]
              whitespace-nowrap
            "
            style={{
              color: `${BLACK}07`,
            }}
          >
            DHAVAL
          </motion.div>
        </div>
      </div>

      {/* =====================================================
          SMALL ORANGE CORNER DETAIL
      ===================================================== */}

      <motion.div
        className="
          absolute
          bottom-0
          right-0
          w-20
          h-[3px]
        "
        style={{
          backgroundColor: ORANGE,
        }}
        initial={{
          width: 0,
        }}
        whileInView={{
          width: 80,
        }}
        viewport={{
          once: true,
        }}
        transition={{
          duration: 0.8,
        }}
      />
    </footer>
  );
}
