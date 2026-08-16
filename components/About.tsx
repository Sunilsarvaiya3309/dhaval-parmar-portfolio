"use client";

import { motion } from "framer-motion";
import { FaGraduationCap } from "react-icons/fa";
import { MdDateRange } from "react-icons/md";
import { useEffect, useRef, useState } from "react";

// ==========================================
// STATS
// ==========================================

const stats = [
  {
    id: "01",
    number: 2,
    suffix: "+",
    title: "Years Experience",
  },
  {
    id: "02",
    number: 1300,
    suffix: "+",
    title: "Satisfied Clients",
  },
  {
    id: "03",
    number: 5,
    suffix: "+",
    title: "Design Tools",
  },
  {
    id: "04",
    number: 2,
    suffix: "",
    title: "Creative Roles",
  },
];

// ==========================================
// DESIGN SPECIALIZATIONS
// ==========================================

const cards = [
  {
    number: "01",
    title: "Logo Design",
    text: "Creating memorable, timeless and distinctive logos that communicate the personality of a brand.",
  },
  {
    number: "02",
    title: "Brand Identity",
    text: "Building consistent visual identities through typography, colors, graphics and brand systems.",
  },
  {
    number: "03",
    title: "Social Media",
    text: "Designing engaging social media creatives that help brands communicate and stand out online.",
  },
  {
    number: "04",
    title: "Print Design",
    text: "Creating professional brochures, posters, flyers and other print-ready marketing materials.",
  },
  {
    number: "05",
    title: "Digital Design",
    text: "Designing modern digital experiences and visual content using Figma, Canva and Adobe tools.",
  },
];

// ==========================================
// EXPERIENCE
// ==========================================

const experiences = [
  {
    company: "Visual Pioneer Studio",
    location: "India",
    role: "Graphic Designer",
    period: "07/10/2024 — 06/10/2025",
    insight:
      "Designed unique and impactful logos that communicate brand identity and stand out visually. Focused on creating timeless, versatile and audience-focused designs while understanding each client's brand requirements.",
  },
  {
    company: "Adwenza Digital Marketing Agency",
    location: "India",
    role: "Graphic Designer · Social Media Manager · Content Writer",
    period: "10/12/2025 — Present",
    current: true,
    insight:
      "Working across graphic design, social media management and content creation. Developing creative visual content for digital marketing campaigns while maintaining brand consistency across multiple platforms.",
  },
];

// ==========================================
// EDUCATION
// ==========================================

const education = [
  {
    id: "01",
    year: "2021 — 2024",
    degree: "Digital Content Creation",
    university: "Arena Animation",
    location: "C.G. Road, Ahmedabad",
    desc: "Focused on professional digital content creation, graphic design and creative production while developing practical skills across modern design tools.",
    skills: ["Graphic Design", "Digital Content", "Creative Design"],
  },
  {
    id: "02",
    year: "2020 — 2021",
    degree: "Bachelor of Computer Applications",
    university: "L.P. Savani Satuababa B.C.A College",
    location: "Palitana, Gujarat",
    desc: "Studied computer applications and developed a foundation in technology, digital tools and computer-based creative workflows.",
    skills: ["Computer Applications", "Technology", "Digital Skills"],
  },
  {
    id: "03",
    year: "2018 — 2019",
    degree: "Higher Secondary Certificate",
    university: "Shree Gyanguru Vidhyapeeth",
    location: "Gujarat, India",
    desc: "Completed higher secondary education while developing communication, analytical and creative thinking skills.",
    skills: ["Communication", "Creative Thinking", "Analysis"],
  },
];

// ==========================================
// SKILLS
// ==========================================

const skills = [
  "Adobe Illustrator",
  "Adobe Photoshop",
  "Adobe InDesign",
  "Figma",
  "Canva",
  "AI Tools",
];

// ==========================================
// SECTION TITLE
// ==========================================

function AnimatedTitle({
  children,
  orange = true,
}: {
  children: string;
  orange?: boolean;
}) {
  const words = children.split(" ");

  return (
    <h2
      className="
        text-3xl sm:text-5xl
        font-black
        tracking-tight
        leading-[1.15]
        mb-8
        overflow-visible
        flex flex-wrap
      "
    >
      {words.map((word, wordIndex) => (
        <span
          key={`${word}-${wordIndex}`}
          className="inline-flex whitespace-nowrap"
        >
          {word.split("").map((char, charIndex) => (
            <motion.span
              key={`${wordIndex}-${charIndex}`}
              initial={{
                opacity: 0,
                y: 25,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                margin: "-80px",
              }}
              transition={{
                delay: (wordIndex * 10 + charIndex) * 0.035,
                duration: 0.4,
              }}
              whileHover={{
                y: -6,
                color: "#ff4d00",
              }}
              className={`inline-block ${
                orange ? "text-[#ff4d00]" : "text-black"
              }`}
            >
              {char}
            </motion.span>
          ))}

          {/* Real space between words */}
          {wordIndex < words.length - 1 && (
            <span className="inline-block w-[0.3em]" />
          )}
        </span>
      ))}
    </h2>
  );
}
// ==========================================
// MAIN COMPONENT
// ==========================================

export default function About() {
  const [activeTooltip, setActiveTooltip] = useState<number | null>(null);

  const carouselRef = useRef<HTMLDivElement>(null);

  const [width, setWidth] = useState(0);

  // ========================================
  // CAROUSEL WIDTH
  // ========================================

  useEffect(() => {
    const updateWidth = () => {
      if (carouselRef.current) {
        setWidth(
          carouselRef.current.scrollWidth - carouselRef.current.offsetWidth,
        );
      }
    };

    updateWidth();

    window.addEventListener("resize", updateWidth);

    return () => {
      window.removeEventListener("resize", updateWidth);
    };
  }, []);

  // ========================================
  // CLOSE TOOLTIP
  // ========================================

  useEffect(() => {
    const close = () => {
      setActiveTooltip(null);
    };

    window.addEventListener("click", close);

    return () => {
      window.removeEventListener("click", close);
    };
  }, []);

  return (
    <section
      id="about"
      className="relative bg-[#f2f0ea] text-black py-24 sm:py-32 px-5 sm:px-8 overflow-hidden"
    >
      {/* =====================================
          DECORATIVE BACKGROUND
      ====================================== */}

      <div className="absolute top-20 right-[-100px] w-[250px] h-[250px] rounded-full border border-black/10 pointer-events-none" />

      <div className="absolute top-28 right-[-40px] w-[130px] h-[130px] rounded-full bg-[#ff4d00]/10 pointer-events-none" />

      <div className="absolute bottom-20 left-[-100px] w-[220px] h-[220px] border border-black/10 rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* ===================================
            ABOUT INTRO
        ==================================== */}

        <div className="grid lg:grid-cols-2 gap-14 lg:gap-24 items-center mb-28">
          {/* LEFT */}
          <motion.div
            initial={{
              opacity: 0,
              x: -50,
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
            }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="w-10 h-[2px] bg-[#ff4d00]" />

              <span className="text-xs uppercase tracking-[0.3em] text-gray-500">
                About The Designer
              </span>
            </div>

            <AnimatedTitle>About Me</AnimatedTitle>

            <p className="text-gray-600 leading-relaxed text-base sm:text-lg mb-6">
              I am <strong className="text-black">Dhaval Parmar</strong>, a
              Senior Graphic Designer and Social Media Manager with over{" "}
              <strong className="text-[#ff4d00]">
                2 years of professional experience
              </strong>
              .
            </p>

            <p className="text-gray-600 leading-relaxed mb-6">
              I specialize in creating impactful visual identities, memorable
              logos and engaging digital content. My approach combines
              creativity, strategy and attention to detail to turn ideas into
              visuals that connect with audiences.
            </p>

            <p className="text-gray-600 leading-relaxed">
              From branding and logo design to social media creatives and
              digital content, I enjoy creating designs that are clean,
              meaningful and visually distinctive.
            </p>

            {/* DESIGNER ROLE */}

            <div className="mt-8 inline-flex items-center gap-3 border border-black/10 bg-white/50 px-5 py-3 rounded-full">
              <span className="w-2 h-2 rounded-full bg-[#ff4d00] animate-pulse" />

              <span className="text-xs sm:text-sm font-semibold tracking-wide">
                Senior Graphic Designer & Social Media Manager
              </span>
            </div>
          </motion.div>

          {/* RIGHT STATS */}

          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            {stats.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{
                  opacity: 0,
                  y: 50,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
                whileHover={{
                  y: -8,
                }}
                className="group relative bg-white border border-black/10 p-5 sm:p-7 min-h-[150px] sm:min-h-[180px] flex flex-col justify-between overflow-hidden"
              >
                {/* Orange corner */}

                <motion.div
                  className="absolute top-0 right-0 w-10 h-10 bg-[#ff4d00]"
                  initial={{
                    x: 40,
                    y: -40,
                  }}
                  whileInView={{
                    x: 0,
                    y: 0,
                  }}
                  transition={{
                    delay: index * 0.15,
                  }}
                />

                <span className="text-xs tracking-[0.2em] text-gray-400">
                  {item.id}
                </span>

                <div>
                  <h3 className="text-3xl sm:text-5xl font-black text-black group-hover:text-[#ff4d00] transition-colors">
                    <Counter
                      value={item.number}
                      suffix={item.suffix}
                      duration={2}
                    />
                  </h3>

                  <p className="text-gray-500 text-xs sm:text-sm mt-2">
                    {item.title}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ===================================
            DESIGN SPECIALIZATIONS
        ==================================== */}

        <div className="mb-28">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-[#ff4d00] text-sm font-bold">01</span>

                <span className="h-[1px] w-12 bg-black/20" />
              </div>

              <AnimatedTitle>What I Do</AnimatedTitle>
            </div>

            <p className="max-w-sm text-sm text-gray-500 leading-relaxed">
              Creative solutions designed to help brands communicate clearly,
              look memorable and connect with their audience.
            </p>
          </div>

          {/* DRAG CAROUSEL */}

          <motion.div
            ref={carouselRef}
            className="flex gap-4 sm:gap-6 cursor-grab active:cursor-grabbing"
            drag="x"
            dragConstraints={{
              left: -width,
              right: 0,
            }}
            whileTap={{
              cursor: "grabbing",
            }}
          >
            {cards.map((card) => (
              <motion.div
                key={card.number}
                whileHover={{
                  y: -8,
                }}
                className="group relative min-w-[250px] sm:min-w-[300px] md:min-w-[340px] bg-black text-white p-7 sm:p-8 flex flex-col justify-between min-h-[260px] overflow-hidden"
              >
                {/* Number */}

                <span className="text-[#ff4d00] text-sm font-bold">
                  {card.number}
                </span>

                <div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-3">
                    {card.title}
                  </h3>

                  <p className="text-gray-400 text-sm line-clamp-4 leading-relaxed">
                    {card.text}
                  </p>
                </div>

                {/* Decorative line */}

                <div className="absolute bottom-0 left-0 h-1 bg-[#ff4d00] w-0 group-hover:w-full" />

                <motion.div
                  className="absolute right-[-30px] bottom-[-30px] w-24 h-24 rounded-full border border-white/10"
                  animate={{
                    rotate: 360,
                  }}
                  transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* ===================================
            SKILLS
        ==================================== */}

        <div className="mb-28">
          <div className="border-t border-black/10 pt-10">
            <div className="grid lg:grid-cols-[0.7fr_1.3fr] gap-10 items-start">
              <div>
                <span className="text-xs uppercase tracking-[0.3em] text-gray-400">
                  Creative Toolkit
                </span>

                <h2 className="text-3xl sm:text-4xl font-black mt-3">
                  Design <span className="text-[#ff4d00]">Skills</span>
                </h2>
              </div>

              <div className="flex flex-wrap gap-3">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill}
                    initial={{
                      opacity: 0,
                      y: 20,
                    }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                    }}
                    viewport={{
                      once: true,
                    }}
                    transition={{
                      delay: index * 0.08,
                    }}
                    whileHover={{
                      scale: 1.05,
                      backgroundColor: "#ff4d00",
                      color: "#ffffff",
                    }}
                    className="px-5 py-3 border border-black/15 bg-white text-sm font-semibold transition-colors cursor-default"
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ===================================
            EXPERIENCE
        ==================================== */}

        <div className="mb-28">
          <div className="text-center mb-14">
            <span className="text-xs uppercase tracking-[0.3em] text-gray-400">
              Professional Journey
            </span>

            <AnimatedTitle>Work Experience</AnimatedTitle>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.company}
                initial={{
                  opacity: 0,
                  y: 50,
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
                  delay: index * 0.15,
                }}
                onMouseEnter={() => setActiveTooltip(index)}
                onMouseLeave={() => setActiveTooltip(null)}
                className="relative bg-white border border-black/10 p-6 sm:p-8 hover:border-[#ff4d00] transition-colors"
              >
                {/* NUMBER */}

                <div className="flex justify-between items-start mb-8">
                  <span className="text-[#ff4d00] font-bold text-sm">
                    0{index + 1}
                  </span>

                  {exp.current && (
                    <span className="text-[10px] uppercase tracking-wider bg-[#ff4d00] text-white px-3 py-1">
                      Current
                    </span>
                  )}
                </div>

                {/* COMPANY */}

                <h3 className="text-2xl font-black mb-2">{exp.company}</h3>

                <p className="text-gray-500 text-sm mb-1">{exp.location}</p>

                {/* ROLE */}

                <p className="text-[#ff4d00] font-semibold text-sm mb-2">
                  {exp.role}
                </p>

                <p className="text-gray-400 text-xs mb-6">{exp.period}</p>

                {/* INFO BUTTON */}

                <button
                  onClick={(e) => {
                    e.stopPropagation();

                    setActiveTooltip(activeTooltip === index ? null : index);
                  }}
                  className="absolute bottom-7 right-7 w-8 h-8 rounded-full border border-black/20 text-sm font-bold hover:bg-[#ff4d00] hover:text-white hover:border-[#ff4d00] transition-colors"
                >
                  i
                </button>

                {/* INSIGHT */}

                <motion.div
                  initial={{
                    opacity: 0,
                    scale: 0.95,
                    y: 10,
                  }}
                  animate={{
                    opacity: activeTooltip === index ? 1 : 0,
                    scale: activeTooltip === index ? 1 : 0.95,
                    y: activeTooltip === index ? 0 : 10,
                  }}
                  transition={{
                    duration: 0.25,
                  }}
                  className={`absolute left-5 right-5 bottom-20 z-20 bg-black text-white p-5 shadow-2xl ${
                    activeTooltip === index
                      ? "pointer-events-auto"
                      : "pointer-events-none"
                  }`}
                >
                  <p className="text-[#ff4d00] text-xs uppercase tracking-wider font-bold mb-2">
                    Experience Insight
                  </p>

                  <p className="text-gray-300 text-xs leading-relaxed">
                    {exp.insight}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ===================================
            EDUCATION
        ==================================== */}

        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-xs uppercase tracking-[0.3em] text-gray-400">
              Academic Background
            </span>

            <AnimatedTitle>Educational Journey</AnimatedTitle>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {education.map((edu, index) => (
              <motion.div
                key={edu.id}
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
                }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                whileHover={{
                  y: -8,
                }}
                className="relative bg-white border border-black/10 p-7 hover:border-[#ff4d00] transition-colors"
              >
                {/* TOP */}

                <div className="flex items-center justify-between mb-8">
                  <div className="w-12 h-12 bg-black text-white flex items-center justify-center">
                    <FaGraduationCap className="text-[#ff4d00] text-xl" />
                  </div>

                  <span className="text-[#ff4d00] font-bold text-sm">
                    {edu.id}
                  </span>
                </div>

                {/* YEAR */}

                <div className="flex items-center gap-2 text-gray-400 text-xs mb-4">
                  <MdDateRange className="text-[#ff4d00]" />

                  <span>{edu.year}</span>
                </div>

                {/* DEGREE */}

                <h3 className="text-xl font-black mb-3">{edu.degree}</h3>

                <p className="text-gray-600 text-sm font-medium mb-1">
                  {edu.university}
                </p>

                <p className="text-gray-400 text-xs mb-5">{edu.location}</p>

                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  {edu.desc}
                </p>

                {/* TAGS */}

                <div className="flex flex-wrap gap-2">
                  {edu.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-[10px] px-3 py-1 border border-black/10 text-gray-500"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* ORANGE LINE */}

                <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#ff4d00]" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* ===================================
            CONTACT STRIP
        ==================================== */}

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
          className="mt-24 bg-black text-white p-8 sm:p-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
        >
          <div>
            <span className="text-[#ff4d00] text-xs uppercase tracking-[0.3em]">
              Let's Create
            </span>

            <h3 className="text-2xl sm:text-3xl font-black mt-2">
              Have a design project in mind?
            </h3>
          </div>

          <div className="text-sm text-gray-400 space-y-2">
            <p>+91 8780826085</p>

            <p>parmardhaval0626@gmail.com</p>

            <p>Navrangpura, Ahmedabad</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Counter({
  value,
  suffix = "",
  duration = 2,
}: {
  value: number;
  suffix?: string;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!ref.current || started) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.5,
      },
    );

    observer.observe(ref.current);

    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;

    let startTime: number | null = null;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;

      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);

      // Smooth ease-out animation
      const eased = 1 - Math.pow(1 - progress, 4);

      const current = Math.floor(eased * value);

      setCount(current);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(value);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, [started, value, duration]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}
