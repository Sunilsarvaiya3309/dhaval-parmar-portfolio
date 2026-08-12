"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiMail,
  FiPhone,
  FiSend,
  FiMapPin,
  FiLinkedin,
  FiInstagram,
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

  const showToast = (
    message: string,
    type: "success" | "error" = "success",
  ) => {
    setToast({
      show: true,
      type,
      message,
    });

    setTimeout(() => {
      setToast((prev) => ({
        ...prev,
        show: false,
      }));
    }, 3500);
  };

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

    window.open(url, "_blank");

    showToast("Opening WhatsApp — let's create something great!", "success");

    setName("");
    setEmail("");
    setMessage("");
  };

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

  return (
    <section
      id="contact"
      style={{ backgroundColor: CREAM }}
      className="relative overflow-hidden text-[#050505] py-24 md:py-32"
    >
      {/* =====================================================
          BACKGROUND DECORATION
      ===================================================== */}

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Very subtle grid */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(${LIGHT_GRAY} 1px, transparent 1px),
              linear-gradient(90deg, ${LIGHT_GRAY} 1px, transparent 1px)
            `,
            backgroundSize: "100px 100px",
          }}
        />

        {/* Large orange glow */}
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.06, 0.12, 0.06],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute
            w-[400px]
            h-[400px]
            md:w-[650px]
            md:h-[650px]
            rounded-full
            blur-[120px]
            -top-[300px]
            -right-[200px]
          "
          style={{
            backgroundColor: ORANGE,
          }}
        />

        {/* Bottom orange glow */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.03, 0.08, 0.03],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute
            w-[350px]
            h-[350px]
            rounded-full
            blur-[120px]
            -bottom-[200px]
            -left-[150px]
          "
          style={{
            backgroundColor: ORANGE,
          }}
        />

        {/* Decorative circle */}
        <motion.div
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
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
            borderColor: `${ORANGE}35`,
          }}
        />

        {/* Small dots */}
        <motion.div
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.4, 1, 0.4],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="absolute w-3 h-3 rounded-full top-28 right-[22%]"
          style={{
            backgroundColor: ORANGE,
          }}
        />

        <div
          className="absolute w-2 h-2 rounded-full bottom-32 left-[8%]"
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
              y: -30,
              scale: 0.9,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: -20,
              scale: 0.95,
            }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 22,
            }}
            className="
              fixed
              top-6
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
                backgroundColor: toast.type === "success" ? BLACK : "#B42318",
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
                    toast.type === "success" ? ORANGE : "#FFDDD8",
                  color: toast.type === "success" ? "white" : "#B42318",
                }}
              >
                {toast.type === "success" ? <FiCheck /> : <FiX />}
              </div>

              <p className="text-sm font-medium flex-1">{toast.message}</p>

              <button
                onClick={() =>
                  setToast((prev) => ({
                    ...prev,
                    show: false,
                  }))
                }
                className="opacity-60 hover:opacity-100 transition"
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

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10">
        {/* =====================================================
            HEADER
        ===================================================== */}

        <motion.div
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
            duration: 0.8,
          }}
          className="mb-16 md:mb-24"
        >
          {/* Small label */}

          <div className="flex items-center gap-4 mb-7">
            <motion.span
              initial={{
                width: 0,
              }}
              whileInView={{
                width: 55,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.7,
              }}
              className="h-[2px]"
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

          {/* Main heading */}

          <motion.h2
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
              delay: 0.15,
              duration: 0.8,
            }}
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
          </motion.h2>

          <motion.p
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
              delay: 0.35,
              duration: 0.6,
            }}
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
            Have a logo idea, branding project, social media campaign, or
            creative concept? Let's transform your idea into something bold,
            memorable and visually meaningful.
          </motion.p>
        </motion.div>

        {/* =====================================================
            MAIN GRID
        ===================================================== */}

        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-14 lg:gap-24">
          {/* =================================================
              LEFT SIDE
          ================================================= */}

          <motion.div
            initial={{
              opacity: 0,
              x: -80,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.9,
            }}
            className="relative"
          >
            {/* Decorative vertical orange line */}

            <motion.div
              initial={{
                height: 0,
              }}
              whileInView={{
                height: "100%",
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 1.2,
              }}
              className="
                absolute
                left-0
                top-0
                w-[2px]
              "
              style={{
                backgroundColor: ORANGE,
              }}
            />

            <div className="pl-7 md:pl-10">
              {/* Number */}

              <motion.p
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
                  delay: 0.2,
                }}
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
              </motion.p>

              {/* Heading */}

              <motion.h3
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
                  delay: 0.3,
                  duration: 0.7,
                }}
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
              </motion.h3>

              <motion.p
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
                  delay: 0.5,
                }}
                className="max-w-md leading-relaxed mb-10"
                style={{
                  color: GRAY,
                }}
              >
                Whether you need a powerful brand identity, scroll-stopping
                social media graphics, or a completely new visual direction —
                I'm ready to bring your ideas to life.
              </motion.p>

              {/* =================================================
                  CONTACT ITEMS
              ================================================= */}

              <div>
                {contactItems.map((item, index) => {
                  const Icon = item.icon;

                  const content = (
                    <motion.div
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
                        delay: 0.55 + index * 0.12,
                        duration: 0.6,
                      }}
                      whileHover={{
                        x: 10,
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
                      {/* Icon */}

                      <motion.div
                        whileHover={{
                          scale: 1.12,
                          rotate: 8,
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 300,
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

                      {/* Text */}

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

                      {/* Arrow */}

                      {item.href && (
                        <FiArrowUpRight
                          className="
                            ml-auto
                            opacity-30
                            group-hover:opacity-100
                            group-hover:translate-x-1
                            group-hover:-translate-y-1
                            transition-all
                          "
                          style={{
                            color: ORANGE,
                          }}
                        />
                      )}
                    </motion.div>
                  );

                  return item.href ? (
                    <a key={item.label} href={item.href}>
                      {content}
                    </a>
                  ) : (
                    <div key={item.label}>{content}</div>
                  );
                })}
              </div>

              {/* =================================================
                  SOCIAL LINKS
              ================================================= */}

              <motion.div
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
                  delay: 1,
                }}
                className="flex items-center gap-4 mt-7"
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
                  whileHover={{
                    scale: 1.12,
                    backgroundColor: BLACK,
                    color: "white",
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
                  "
                  style={{
                    borderColor: LIGHT_GRAY,
                  }}
                >
                  <FiLinkedin />
                </motion.a>

                {/* <motion.a
                  href="https://www.instagram.com/dhvl.6?igsh=czExMmUyODh1eGhn"
                  target="_blank"
                  whileHover={{
                    scale: 1.12,
                    backgroundColor: ORANGE,
                    color: "white",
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
                  "
                  style={{
                    borderColor: LIGHT_GRAY,
                  }}
                >
                  <FiInstagram />
                </motion.a> */}
              </motion.div>
            </div>
          </motion.div>

          {/* =================================================
              RIGHT FORM
          ================================================= */}

          <motion.div
            initial={{
              opacity: 0,
              x: 80,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.9,
            }}
            className="relative"
          >
            {/* Decorative orange circle */}

            <motion.div
              animate={{
                rotate: [0, 90, 180, 270, 360],
              }}
              transition={{
                duration: 18,
                repeat: Infinity,
                ease: "linear",
              }}
              className="
                absolute
                -top-10
                -right-5
                w-20
                h-20
                rounded-full
                border-[8px]
                border-transparent
                pointer-events-none
              "
              style={{
                borderTopColor: ORANGE,
              }}
            />

            {/* FORM */}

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
                shadow-[0_25px_80px_rgba(0,0,0,0.08)]
              "
            >
              {/* Orange corner shape */}

              <motion.div
                initial={{
                  scale: 0,
                  opacity: 0,
                }}
                whileInView={{
                  scale: 1,
                  opacity: 1,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: 0.4,
                  type: "spring",
                }}
                className="
                  absolute
                  top-0
                  right-0
                  w-24
                  h-24
                  rounded-bl-[100%]
                  pointer-events-none
                "
                style={{
                  backgroundColor: ORANGE,
                }}
              />

              {/* Form header */}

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

              {/* NAME */}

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
                  "
                />
              </div>

              {/* EMAIL */}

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
                  "
                />
              </div>

              {/* MESSAGE */}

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
                    resize-none
                  "
                />
              </div>

              {/* BUTTON */}

              <motion.button
                type="submit"
                whileHover={{
                  scale: 1.02,
                }}
                whileTap={{
                  scale: 0.97,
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
                {/* Hover orange animation */}

                <motion.span
                  initial={{
                    x: "-100%",
                  }}
                  whileHover={{
                    x: 0,
                  }}
                  transition={{
                    duration: 0.4,
                  }}
                  className="
                    absolute
                    inset-0
                    rounded-full
                  "
                  style={{
                    backgroundColor: ORANGE,
                  }}
                />

                <FiSend
                  className="
                    relative
                    z-10
                    group-hover:translate-x-1
                    transition
                  "
                />

                <span className="relative z-10">Send via WhatsApp</span>

                <FiArrowUpRight
                  className="
                    relative
                    z-10
                    group-hover:translate-x-1
                    group-hover:-translate-y-1
                    transition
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
