"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from "framer-motion";

export default function AnimatedCursor() {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const cursorX = useSpring(mouseX, {
    stiffness: 180,
    damping: 22,
    mass: 0.4,
  });

  const cursorY = useSpring(mouseY, {
    stiffness: 180,
    damping: 22,
    mass: 0.4,
  });

  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Don't enable cursor on touch devices
    const isTouchDevice =
      "ontouchstart" in window || navigator.maxTouchPoints > 0;

    if (isTouchDevice) return;

    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      setVisible(true);

      const target = e.target as HTMLElement;

      const clickable = target.closest(
        "a, button, input, textarea, select, [role='button']",
      );

      setHovering(!!clickable);
    };

    const mouseLeave = () => {
      setVisible(false);
    };

    const mouseEnter = () => {
      setVisible(true);
    };

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseleave", mouseLeave);
    document.addEventListener("mouseenter", mouseEnter);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseleave", mouseLeave);
      document.removeEventListener("mouseenter", mouseEnter);
    };
  }, [mouseX, mouseY]);

  return (
    <AnimatePresence>
      {visible && (
        <>
          {/* =====================================
              OUTER CURSOR
          ====================================== */}

          <motion.div
            className="fixed top-0 left-0 pointer-events-none z-[9999] hidden sm:flex items-center justify-center"
            style={{
              x: cursorX,
              y: cursorY,
              translateX: "-50%",
              translateY: "-50%",
            }}
            initial={{
              opacity: 0,
              scale: 0.5,
            }}
            animate={{
              opacity: 1,
              scale: hovering ? 1.5 : 1,
            }}
            exit={{
              opacity: 0,
              scale: 0.5,
            }}
            transition={{
              duration: 0.25,
              ease: "easeOut",
            }}
          >
            {/* Main Ring */}
            <motion.div
              animate={{
                width: hovering ? 58 : 34,
                height: hovering ? 58 : 34,
                borderColor: hovering ? "#ff4d00" : "#111111",
              }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 20,
              }}
              className="rounded-full border-[1.5px] flex items-center justify-center bg-white/5"
            >
              {/* =================================
                  CENTER DOT
              ================================== */}

              <motion.div
                animate={{
                  width: hovering ? 5 : 7,
                  height: hovering ? 5 : 7,
                  backgroundColor: hovering ? "#ff4d00" : "#111111",
                }}
                transition={{
                  duration: 0.2,
                }}
                className="rounded-full"
              />
            </motion.div>
          </motion.div>

          {/* =====================================
              HOVER LABEL
          ====================================== */}

          <AnimatePresence>
            {hovering && (
              <motion.div
                className="fixed top-0 left-0 pointer-events-none z-[9998] hidden sm:block"
                style={{
                  x: cursorX,
                  y: cursorY,
                }}
                initial={{
                  opacity: 0,
                  scale: 0.7,
                  x: 0,
                  y: 0,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  x: 38,
                  y: 38,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.7,
                }}
                transition={{
                  duration: 0.2,
                  ease: "easeOut",
                }}
              >
                <div className="bg-black text-white rounded-full px-3 py-1.5">
                  <span className="text-[8px] uppercase tracking-[0.25em] font-semibold">
                    View
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </AnimatePresence>
  );
}
