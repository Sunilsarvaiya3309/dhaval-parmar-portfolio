"use client";

import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";

let lenis: Lenis | null = null;

export function scrollToId(id: string) {
  const element = document.getElementById(id);

  if (!element) {
    console.warn(`Element with id "${id}" not found`);
    return;
  }

  if (!lenis) {
    // Fallback if Lenis hasn't initialized yet
    element.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
    return;
  }

  lenis.scrollTo(element, {
    offset: 0,
    duration: 1.2,
  });
}

export default function SmoothScroll() {
  useEffect(() => {
    const instance = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      lerp: 0.1,
      easing: (t: number) => 1 - Math.pow(1 - t, 4),
    });

    lenis = instance;

    let animationFrame: number;

    function raf(time: number) {
      instance.raf(time);
      animationFrame = requestAnimationFrame(raf);
    }

    animationFrame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(animationFrame);

      instance.destroy();

      if (lenis === instance) {
        lenis = null;
      }
    };
  }, []);

  return null;
}
