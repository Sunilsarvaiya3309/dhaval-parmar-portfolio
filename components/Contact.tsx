"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  FiMail,
  FiPhone,
  FiSend,
  FiMapPin,
  FiLinkedin,
  FiArrowUpRight,
  FiCheck,
  FiX,
} from "react-icons/fi";

const ORANGE = "#FF4D00";
const BLACK = "#050505";
const CREAM = "#F5F3EE";
const GRAY = "#687386";
const LIGHT_GRAY = "#D9D6CF";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [toast, setToast] = useState({
    show: false,
    type: "success" as "success" | "error",
    message: "",
  });

  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const shouldReduceMotion = useReducedMotion();

  // ==========================================================
  // TOAST
  // ==========================================================

  const showToast = (
    message: string,
    type: "success" | "error" = "success"
  ) => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }

    setToast({
      show: true,
      type,
      message,
    });

    toastTimerRef.current = setTimeout(() => {
      setToast((prev) => ({
        ...prev,
        show: false,
      }));
    }, 2800);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  // ==========================================================
  // WHATSAPP
  // ==========================================================

  const handleWhatsApp = () => {
    if (!name.trim() || !email.trim() || !message.trim()) {
      showToast("Please complete all fields before sending.", "error");
      return;
    }

    const phoneNumber = "918780826085";

    const text = `Hello Dhaval,

My name is ${name}.

Email: ${email}

Project Details:
${message}

I found your portfolio and would like to discuss a design project with you.`;

    const encodedText = encodeURIComponent(text);

    const url = `https://wa.me/${phoneNumber}?text=${encodedText}`;

    window.open(url, "_blank", "noopener,noreferrer");

    showToast(
      "Opening WhatsApp — let's create something great!",
      "success"
    );

    setName("");
    setEmail("");
    setMessage("");
  };

  // ==========================================================
  // CONTACT ITEMS
  // ==========================================================

  const contactItems = [
    {
      icon: FiMail,
      label: "Email",
      value: "parmardhaval0626@gmail.com",
      href: "mailto:parmardhaval0626@gmail.com",
    },
    {
      icon: FiPhone,
      label: "Phone",
      value: "+91 8780826085",
      href: "tel:+918780826085",
    },
    {
      icon: FiMapPin,
      label: "Based In",
      value: "Navrangpura, Ahmedabad",
      href: undefined,
    },
  ];

  // ==========================================================
  // SIMPLE REVEAL
  // ==========================================================

  const revealAnimation = shouldReduceMotion
    ? {
        initial: {
          opacity: 1,
        },
        whileInView: {
          opacity: 1,
        },
      }
    : {
        initial: {
          opacity: 0,
          y: 8,
        },
        whileInView: {
          opacity: 1,
          y: 0,
        },
      };

  const revealTransition = {
    duration: shouldReduceMotion ? 0 : 0.3,
    ease: "easeOut" as const,
  };

  return (
    <section
      id="contact"
      style={{
        backgroundColor: CREAM,
      }}
      className="
        relative
        overflow-hidden
        text-[#050505]
        py-24
        md:py-32
      "
    >
      {/* =====================================================
          BACKGROUND DECORATION
      ===================================================== */}

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Subtle grid */}

        <div
          className="
            absolute
            inset-0
            opacity-20
          "
          style={{
            backgroundImage: `
              linear-gradient(${LIGHT_GRAY} 1px, transparent 1px),
              linear-gradient(90deg, ${LIGHT_GRAY} 1px, transparent 1px)
            `,
            backgroundSize: "120px 120px",
          }}
        />

        {/* Static orange glow */}

        <div
          className="
            absolute
            w-[300px]
            h-[300px]
            md:w-[500px]
            md:h-[500px]
            rounded-full
            blur-[120px]
            -top-[220px]
            -right-[180px]
            opacity-[0.07]
          "
          style={{
            backgroundColor: ORANGE,
          }}
        />

        {/* Static bottom glow */}

        <div
          className="
            absolute
            w-[280px]
            h-[280px]
            md:w-[400px]
            md:h-[400px]
            rounded-full
            blur-[120px]
            -bottom-[180px]
            -left-[140px]
            opacity-[0.04]
          "
          style={{
            backgroundColor: ORANGE,
          }}
        />

        {/* Static decorative circle */}

        <div
          className="
            absolute
            hidden
            md:block
            w-[420px]
            h-[420px]
            rounded-full
            border
            right-[-180px]
            top-[120px]
          "
          style={{
            borderColor: `${ORANGE}20`,
          }}
        />

        {/* Static dots */}

        <div
          className="
            absolute
            w-3
            h-3
            rounded-full
            top-28
            right-[22%]
            opacity-70
          "
          style={{
            backgroundColor: ORANGE,
          }}
        />

        <div
          className="
            absolute
            w-2
            h-2
            rounded-full
            bottom-32
            left-[8%]
            opacity-50
          "
          style={{
            backgroundColor: BLACK,
          }}
        />
      </div>

      {/* =====================================================
          CUSTOM TOAST
      ===================================================== */}

      <AnimatePresence>
        {toast.show && (
          <motion.div
            initial={{
              opacity: 0,
              y: -10,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -8,
            }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.18,
              ease: "easeOut",
            }}
            className="
              fixed
              top-5
              left-1/2
              -translate-x-1/2
              z-[9999]
              w-[calc(100%-32px)]
              max-w-md
            "
          >
            <div
              className="
                flex
                items-center
                gap-4
                px-5
                py-4
                rounded-2xl
                shadow-2xl
              "
              style={{
                backgroundColor:
                  toast.type === "success" ? BLACK : "#B42318",
                color: "white",
              }}
            >
              <div
                className="
                  w-9
                  h-9
                  rounded-full
                  flex
                  items-center
                  justify-center
                  shrink-0
                "
                style={{
                  backgroundColor:
                    toast.type === "success"
                      ? ORANGE
                      : "#FFDDD8",
                  color:
                    toast.type === "success"
                      ? "white"
                      : "#B42318",
                }}
              >
                {toast.type === "success" ? (
                  <FiCheck />
                ) : (
                  <FiX />
                )}
              </div>

              <p className="text-sm font-medium flex-1">
                {toast.message}
              </p>

              <button
                type="button"
                onClick={() =>
                  setToast((prev) => ({
                    ...prev,
                    show: false,
                  }))
                }
                className="
                  opacity-60
                  hover:opacity-100
                  transition-opacity
                  duration-150
                "
                aria-label="Close notification"
              >
                <FiX />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =====================================================
          CONTENT
      ===================================================== */}

      <div
        className="
          relative
          z-10
          max-w-7xl
          mx-auto
          px-5
          md:px-10
        "
      >
        {/* =====================================================
            HEADER
        ===================================================== */}

        <motion.div
          {...revealAnimation}
          viewport={{
            once: true,
            amount: 0.05,
          }}
          transition={revealTransition}
          className="mb-16 md:mb-24"
        >
          {/* SMALL LABEL */}

          <div className="flex items-center gap-4 mb-7">
            <span
              className="
                w-12
                md:w-14
                h-[2px]
              "
              style={{
                backgroundColor: BLACK,
              }}
            />

            <span
              className="
                text-xs
                md:text-sm
                uppercase
                tracking-[0.35em]
                font-bold
              "
              style={{
                color: GRAY,
              }}
            >
              Let's Create Together
            </span>
          </div>

          {/* MAIN HEADING */}

          <h2
            className="
              text-[clamp(3.5rem,10vw,9rem)]
              leading-[0.8]
              font-black
              uppercase
              tracking-[-0.07em]
            "
          >
            LET'S
            <br />

            <span
              style={{
                color: ORANGE,
              }}
            >
              CONNECT.
            </span>
          </h2>

          {/* DESCRIPTION */}

          <p
            className="
              mt-8
              max-w-2xl
              text-base
              md:text-xl
              leading-relaxed
            "
            style={{
              color: GRAY,
            }}
          >
            Have a logo idea, branding project, social media
            campaign, or creative concept? Let's transform your
            idea into something bold, memorable and visually
            meaningful.
          </p>
        </motion.div>

        {/* =====================================================
            MAIN GRID
        ===================================================== */}

        <div
          className="
            grid
            lg:grid-cols-[0.9fr_1.1fr]
            gap-14
            lg:gap-24
          "
        >
          {/* =================================================
              LEFT SIDE
          ================================================= */}

          <motion.div
            {...revealAnimation}
            viewport={{
              once: true,
              amount: 0.03,
            }}
            transition={revealTransition}
            className="relative"
          >
            {/* Decorative vertical orange line */}

            <div
              className="
                absolute
                left-0
                top-0
                bottom-0
                w-[2px]
              "
              style={{
                backgroundColor: ORANGE,
              }}
            />

            <div className="pl-7 md:pl-10">
              {/* NUMBER */}

              <p
                className="
                  text-xs
                  tracking-[0.3em]
                  font-bold
                  mb-6
                "
                style={{
                  color: ORANGE,
                }}
              >
                01 / CONTACT
              </p>

              {/* HEADING */}

              <h3
                className="
                  text-3xl
                  md:text-5xl
                  font-black
                  leading-[1]
                  tracking-[-0.04em]
                  mb-6
                "
              >
                LET'S TALK
                <br />
                ABOUT YOUR
                <br />

                <span
                  style={{
                    color: ORANGE,
                  }}
                >
                  NEXT IDEA.
                </span>
              </h3>

              <p
                className="
                  max-w-md
                  leading-relaxed
                  mb-10
                "
                style={{
                  color: GRAY,
                }}
              >
                Whether you need a powerful brand identity,
                scroll-stopping social media graphics, or a
                completely new visual direction — I'm ready to
                bring your ideas to life.
              </p>

              {/* =================================================
                  CONTACT ITEMS
              ================================================= */}

              <div>
                {contactItems.map((item) => {
                  const Icon = item.icon;

                  const content = (
                    <motion.div
                      whileHover={
                        shouldReduceMotion
                          ? undefined
                          : {
                              x: 5,
                            }
                      }
                      transition={{
                        duration: 0.15,
                      }}
                      className="
                        group
                        flex
                        items-center
                        gap-5
                        py-5
                        relative
                      "
                    >
                      {/* ICON */}

                      <motion.div
                        whileHover={
                          shouldReduceMotion
                            ? undefined
                            : {
                                scale: 1.05,
                              }
                        }
                        transition={{
                          duration: 0.15,
                        }}
                        className="
                          w-12
                          h-12
                          rounded-full
                          flex
                          items-center
                          justify-center
                          shrink-0
                        "
                        style={{
                          backgroundColor: `${ORANGE}15`,
                          color: ORANGE,
                        }}
                      >
                        <Icon className="text-xl" />
                      </motion.div>

                      {/* TEXT */}

                      <div className="min-w-0">
                        <p
                          className="
                            text-[10px]
                            uppercase
                            tracking-[0.25em]
                            font-bold
                            mb-1
                          "
                          style={{
                            color: GRAY,
                          }}
                        >
                          {item.label}
                        </p>

                        <p className="text-sm md:text-base font-semibold break-all">
                          {item.value}
                        </p>
                      </div>

                      {/* ARROW */}

                      {item.href && (
                        <FiArrowUpRight
                          className="
                            ml-auto
                            opacity-30
                            md:group-hover:opacity-100
                            md:group-hover:translate-x-1
                            md:group-hover:-translate-y-1
                            transition-all
                            duration-150
                            shrink-0
                          "
                          style={{
                            color: ORANGE,
                          }}
                        />
                      )}
                    </motion.div>
                  );

                  return item.href ? (
                    <a
                      key={item.label}
                      href={item.href}
                    >
                      {content}
                    </a>
                  ) : (
                    <div key={item.label}>
                      {content}
                    </div>
                  );
                })}
              </div>

              {/* =================================================
                  SOCIAL LINKS
              ================================================= */}

              <div
                className="
                  flex
                  items-center
                  gap-4
                  mt-7
                "
              >
                <span
                  className="
                    text-xs
                    uppercase
                    tracking-[0.2em]
                    font-bold
                  "
                  style={{
                    color: GRAY,
                  }}
                >
                  Follow
                </span>

                <motion.a
                  href="https://www.linkedin.com/in/dhaval-parmar-284900307?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : {
                          scale: 1.05,
                          backgroundColor: BLACK,
                          color: "white",
                        }
                  }
                  transition={{
                    duration: 0.15,
                  }}
                  className="
                    w-11
                    h-11
                    rounded-full
                    flex
                    items-center
                    justify-center
                    border
                    transition-colors
                    duration-150
                  "
                  style={{
                    borderColor: LIGHT_GRAY,
                  }}
                >
                  <FiLinkedin />
                </motion.a>
              </div>
            </div>
          </motion.div>

          {/* =================================================
              RIGHT FORM
          ================================================= */}

          <motion.div
            {...revealAnimation}
            viewport={{
              once: true,
              amount: 0.03,
            }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.3,
              ease: "easeOut",
            }}
            className="relative"
          >
            {/* Decorative orange circle */}

            <div
              className="
                absolute
                -top-8
                -right-3
                w-16
                h-16
                rounded-full
                border-[6px]
                border-transparent
                pointer-events-none
              "
              style={{
                borderTopColor: ORANGE,
              }}
            />

            {/* =================================================
                FORM
            ================================================= */}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleWhatsApp();
              }}
              className="
                relative
                bg-white
                rounded-[2rem]
                p-6
                md:p-10
                shadow-[0_20px_60px_rgba(0,0,0,0.07)]
              "
            >
              {/* Orange corner shape */}

              <div
                className="
                  absolute
                  top-0
                  right-0
                  w-20
                  h-20
                  rounded-bl-[100%]
                  pointer-events-none
                "
                style={{
                  backgroundColor: ORANGE,
                }}
              />

              {/* FORM HEADER */}

              <div className="relative z-10 mb-10">
                <p
                  className="
                    text-xs
                    tracking-[0.3em]
                    font-bold
                    mb-4
                  "
                  style={{
                    color: ORANGE,
                  }}
                >
                  02 / SEND MESSAGE
                </p>

                <h3
                  className="
                    text-3xl
                    md:text-5xl
                    font-black
                    tracking-[-0.04em]
                    leading-[0.95]
                  "
                >
                  TELL ME ABOUT
                  <br />
                  YOUR{" "}
                  <span
                    style={{
                      color: ORANGE,
                    }}
                  >
                    PROJECT.
                  </span>
                </h3>
              </div>

              {/* =================================================
                  NAME
              ================================================= */}

              <div className="relative z-10 mb-6">
                <label
                  className="
                    block
                    text-[10px]
                    uppercase
                    tracking-[0.25em]
                    font-bold
                    mb-2
                  "
                  style={{
                    color: GRAY,
                  }}
                >
                  Your Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                  className="
                    w-full
                    bg-[#F5F3EE]
                    rounded-xl
                    px-5
                    py-4
                    outline-none
                    text-black
                    placeholder:text-gray-400
                    focus:ring-2
                    focus:ring-[#FF4D00]/30
                    transition
                    duration-150
                  "
                />
              </div>

              {/* =================================================
                  EMAIL
              ================================================= */}

              <div className="relative z-10 mb-6">
                <label
                  className="
                    block
                    text-[10px]
                    uppercase
                    tracking-[0.25em]
                    font-bold
                    mb-2
                  "
                  style={{
                    color: GRAY,
                  }}
                >
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  className="
                    w-full
                    bg-[#F5F3EE]
                    rounded-xl
                    px-5
                    py-4
                    outline-none
                    text-black
                    placeholder:text-gray-400
                    focus:ring-2
                    focus:ring-[#FF4D00]/30
                    transition
                    duration-150
                  "
                />
              </div>

              {/* =================================================
                  MESSAGE
              ================================================= */}

              <div className="relative z-10 mb-7">
                <label
                  className="
                    block
                    text-[10px]
                    uppercase
                    tracking-[0.25em]
                    font-bold
                    mb-2
                  "
                  style={{
                    color: GRAY,
                  }}
                >
                  Project Details
                </label>

                <textarea
                  rows={5}
                  placeholder="Tell me about your logo, branding, social media or design project..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="
                    w-full
                    bg-[#F5F3EE]
                    rounded-xl
                    px-5
                    py-4
                    outline-none
                    text-black
                    placeholder:text-gray-400
                    focus:ring-2
                    focus:ring-[#FF4D00]/30
                    transition
                    duration-150
                    resize-none
                  "
                />
              </div>

              {/* =================================================
                  BUTTON
              ================================================= */}

              <motion.button
                type="submit"
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : {
                        scale: 1.01,
                      }
                }
                whileTap={
                  shouldReduceMotion
                    ? undefined
                    : {
                        scale: 0.98,
                      }
                }
                transition={{
                  duration: 0.12,
                }}
                className="
                  relative
                  z-10
                  group
                  w-full
                  flex
                  items-center
                  justify-center
                  gap-3
                  bg-[#050505]
                  text-white
                  py-4
                  rounded-full
                  font-bold
                  cursor-pointer
                  overflow-hidden
                "
              >
                {/* Simple hover background */}

                <span
                  className="
                    absolute
                    inset-0
                    bg-[#FF4D00]
                    opacity-0
                    md:group-hover:opacity-100
                    transition-opacity
                    duration-150
                  "
                />

                <FiSend
                  className="
                    relative
                    z-10
                    md:group-hover:translate-x-1
                    transition-transform
                    duration-150
                  "
                />

                <span className="relative z-10">
                  Send via WhatsApp
                </span>

                <FiArrowUpRight
                  className="
                    relative
                    z-10
                    md:group-hover:translate-x-1
                    md:group-hover:-translate-y-1
                    transition-transform
                    duration-150
                  "
                />
              </motion.button>

              <p
                className="
                  text-center
                  text-xs
                  mt-4
                "
                style={{
                  color: GRAY,
                }}
              >
                Your message will open directly in WhatsApp.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}