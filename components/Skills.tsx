"use client";

import { motion } from "framer-motion";
import {
  FiPenTool,
  FiImage,
  FiLayout,
  FiGrid,
  FiEdit3,
  FiCpu,
} from "react-icons/fi";

const ORANGE = "#FF4D00";
const BLACK = "#050505";
const CREAM = "#F5F3EE";
const GRAY = "#687386";
const BORDER = "#D9D6CF";

export default function Skills() {
  const skills = [
    {
      name: "Adobe Illustrator",
      category: "Vector & Logo Design",
      progress: 95,
      icon: FiPenTool,
    },
    {
      name: "Adobe Photoshop",
      category: "Photo & Visual Design",
      progress: 90,
      icon: FiImage,
    },
    {
      name: "Adobe InDesign",
      category: "Layout & Publication",
      progress: 85,
      icon: FiLayout,
    },
    {
      name: "Figma",
      category: "UI & Visual Design",
      progress: 88,
      icon: FiGrid,
    },
    {
      name: "Canva",
      category: "Content & Social Design",
      progress: 92,
      icon: FiEdit3,
    },
    {
      name: "AI Tools",
      category: "Creative Exploration",
      progress: 85,
      icon: FiCpu,
    },
  ];

  return (
    <section
      id="skills"
      className="relative overflow-hidden py-24 md:py-32"
      style={{
        backgroundColor: CREAM,
        color: BLACK,
      }}
    >
      {/* ================= BACKGROUND ================= */}

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.04, 0.08, 0.04],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute
            -top-40
            -right-40
            w-[500px]
            h-[500px]
            rounded-full
            blur-[120px]
          "
          style={{
            backgroundColor: ORANGE,
          }}
        />

        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.025, 0.06, 0.025],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute
            -bottom-60
            -left-60
            w-[450px]
            h-[450px]
            rounded-full
            blur-[120px]
          "
          style={{
            backgroundColor: ORANGE,
          }}
        />
      </div>

      {/* ================= CONTENT ================= */}

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10">
        {/* ================= HEADER ================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 0.8,
          }}
          className="
            grid
            lg:grid-cols-[1fr_420px]
            gap-10
            items-end
            mb-20
          "
        >
          <div>
            {/* Label */}

            <div className="flex items-center gap-4 mb-7">
              <span
                className="w-12 h-[2px]"
                style={{
                  backgroundColor: ORANGE,
                }}
              />

              <span
                className="
                  text-xs
                  md:text-sm
                  uppercase
                  tracking-[0.3em]
                  font-bold
                "
                style={{
                  color: GRAY,
                }}
              >
                Creative Toolkit
              </span>
            </div>

            {/* Heading */}

            <h2
              className="
                text-[clamp(4rem,10vw,9rem)]
                font-black
                uppercase
                tracking-[-0.075em]
                leading-[0.78]
              "
            >
              MY
              <br />

              <span
                style={{
                  color: ORANGE,
                }}
              >
                SKILLS.
              </span>
            </h2>
          </div>

          {/* Intro */}

          <motion.div
            initial={{
              opacity: 0,
              x: 40,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.8,
              delay: 0.15,
            }}
            className="lg:pb-2"
          >
            <p
              className="
                text-base
                md:text-lg
                leading-relaxed
              "
              style={{
                color: GRAY,
              }}
            >
              A creative toolkit built around visual identity, typography,
              image-making and digital design. I use these tools to turn ideas
              into clear and memorable visual experiences.
            </p>

            <div className="flex items-center gap-3 mt-7">
              <div
                className="
                  w-10
                  h-10
                  rounded-full
                  flex
                  items-center
                  justify-center
                "
                style={{
                  backgroundColor: BLACK,
                  color: CREAM,
                }}
              >
                <FiPenTool />
              </div>

              <span
                className="
                  text-xs
                  uppercase
                  tracking-[0.18em]
                  font-bold
                "
                style={{
                  color: GRAY,
                }}
              >
                Design tools & expertise
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* ================= SKILLS ================= */}

        <div className="grid md:grid-cols-2 gap-x-16 gap-y-0">
          {skills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <motion.div
                key={skill.name}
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
                  amount: 0.2,
                }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                }}
                className="
                  group
                  py-7
                  border-t
                "
                style={{
                  borderColor: BORDER,
                }}
              >
                {/* Top */}

                <div className="flex items-center justify-between gap-5 mb-5">
                  <div className="flex items-center gap-4">
                    {/* Icon */}

                    <motion.div
                      whileHover={{
                        scale: 1.1,
                        rotate: -5,
                      }}
                      className="
                        w-11
                        h-11
                        rounded-full
                        flex
                        items-center
                        justify-center
                        shrink-0
                        transition-colors
                        duration-300
                        group-hover:bg-[#FF4D00]
                        group-hover:text-white
                      "
                      style={{
                        backgroundColor: BLACK,
                        color: CREAM,
                      }}
                    >
                      <Icon className="text-lg" />
                    </motion.div>

                    <div>
                      <h3
                        className="
                          text-base
                          md:text-lg
                          font-black
                          tracking-tight
                        "
                      >
                        {skill.name}
                      </h3>

                      <p
                        className="
                          text-[10px]
                          md:text-xs
                          uppercase
                          tracking-[0.15em]
                          mt-1
                        "
                        style={{
                          color: GRAY,
                        }}
                      >
                        {skill.category}
                      </p>
                    </div>
                  </div>

                  {/* Percentage */}

                  <span
                    className="
                      text-xs
                      font-black
                      tabular-nums
                    "
                    style={{
                      color: ORANGE,
                    }}
                  >
                    {skill.progress}%
                  </span>
                </div>

                {/* Progress */}

                <div
                  className="
                    relative
                    w-full
                    h-[3px]
                    overflow-hidden
                  "
                  style={{
                    backgroundColor: BORDER,
                  }}
                >
                  <motion.div
                    initial={{
                      width: 0,
                    }}
                    whileInView={{
                      width: `${skill.progress}%`,
                    }}
                    viewport={{
                      once: true,
                    }}
                    transition={{
                      duration: 1.2,
                      delay: 0.2 + index * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="
                      absolute
                      left-0
                      top-0
                      h-full
                    "
                    style={{
                      backgroundColor: ORANGE,
                    }}
                  />

                  {/* Moving highlight */}

                  <motion.div
                    initial={{
                      x: "-100%",
                    }}
                    whileInView={{
                      x: "400%",
                    }}
                    viewport={{
                      once: true,
                    }}
                    transition={{
                      duration: 1.4,
                      delay: 0.3 + index * 0.08,
                      ease: "easeInOut",
                    }}
                    className="
                      absolute
                      top-0
                      left-0
                      w-20
                      h-full
                      bg-gradient-to-r
                      from-transparent
                      via-white/50
                      to-transparent
                    "
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ================= BOTTOM STATEMENT ================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.8,
          }}
          className="
            mt-20
            md:mt-28
            pt-8
            border-t
            flex
            flex-col
            md:flex-row
            md:items-center
            justify-between
            gap-6
          "
          style={{
            borderColor: BORDER,
          }}
        >
          <p
            className="
              text-xs
              uppercase
              tracking-[0.25em]
              font-bold
            "
            style={{
              color: ORANGE,
            }}
          >
            Tools I create with
          </p>

          <p
            className="
              max-w-2xl
              text-xl
              md:text-2xl
              font-semibold
              leading-tight
              tracking-tight
            "
          >
            From first sketch to final artwork — turning concepts into
            distinctive visual identities.
          </p>
        </motion.div>
      </div>
    </section>
  );
}