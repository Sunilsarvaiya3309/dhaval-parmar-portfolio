"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
};

export default function NavbarParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    // ==========================================
    // CANVAS SETUP
    // ==========================================

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();

    // ==========================================
    // PARTICLE COUNT
    // ==========================================

    let PARTICLE_COUNT = 50;

    if (width < 640) {
      PARTICLE_COUNT = 45;
    } else if (width < 1024) {
      PARTICLE_COUNT = 75;
    }

    // ==========================================
    // MOUSE
    // ==========================================

    const mouse = {
      x: width / 2,
      y: height / 2,
      active: false,
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    // ==========================================
    // CREATE PARTICLES
    // ==========================================

    const particles: Particle[] = [];

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,

        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,

        size: Math.random() * 1.8 + 0.8,

        opacity: Math.random() * 0.4 + 0.15,
      });
    }

    // ==========================================
    // ANIMATION
    // ==========================================

    let animationFrame: number;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // ========================================
      // PARTICLES
      // ========================================

      particles.forEach((particle, index) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        // ======================================
        // BOUNDARIES
        // ======================================

        if (particle.x < -20) {
          particle.x = width + 20;
        }

        if (particle.x > width + 20) {
          particle.x = -20;
        }

        if (particle.y < -20) {
          particle.y = height + 20;
        }

        if (particle.y > height + 20) {
          particle.y = -20;
        }

        // ======================================
        // MOUSE INTERACTION
        // ======================================

        if (mouse.active) {
          const dx = mouse.x - particle.x;
          const dy = mouse.y - particle.y;

          const distance = Math.sqrt(dx * dx + dy * dy);

          const interactionRadius = 170;

          if (distance < interactionRadius) {
            const force = (interactionRadius - distance) / interactionRadius;

            const angle = Math.atan2(dy, dx);

            // Gentle attraction
            particle.vx += Math.cos(angle) * force * 0.012;
            particle.vy += Math.sin(angle) * force * 0.012;

            // Limit velocity
            particle.vx = Math.max(-0.8, Math.min(0.8, particle.vx));

            particle.vy = Math.max(-0.8, Math.min(0.8, particle.vy));
          }
        }

        // ======================================
        // PARTICLE DOT
        // ======================================

        ctx.beginPath();

        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);

        ctx.fillStyle = `rgba(17, 17, 17, ${particle.opacity})`;

        ctx.fill();

        // ======================================
        // PARTICLE CONNECTIONS
        // ======================================

        for (let j = index + 1; j < particles.length; j++) {
          const other = particles[j];

          const dx = particle.x - other.x;
          const dy = particle.y - other.y;

          const distance = Math.sqrt(dx * dx + dy * dy);

          const connectionDistance = 110;

          if (distance < connectionDistance) {
            const opacity = (1 - distance / connectionDistance) * 0.12;

            ctx.beginPath();

            ctx.moveTo(particle.x, particle.y);

            ctx.lineTo(other.x, other.y);

            ctx.strokeStyle = `rgba(17, 17, 17, ${opacity})`;

            ctx.lineWidth = 0.6;

            ctx.stroke();
          }
        }

        // ======================================
        // MOUSE CONNECTION
        // ======================================

        if (mouse.active) {
          const dx = mouse.x - particle.x;
          const dy = mouse.y - particle.y;

          const distance = Math.sqrt(dx * dx + dy * dy);

          const mouseRadius = 180;

          if (distance < mouseRadius) {
            const opacity = (1 - distance / mouseRadius) * 0.28;

            ctx.beginPath();

            ctx.moveTo(particle.x, particle.y);

            ctx.lineTo(mouse.x, mouse.y);

            // Orange designer accent
            ctx.strokeStyle = `rgba(255, 77, 0, ${opacity})`;

            ctx.lineWidth = 0.8;

            ctx.stroke();
          }
        }
      });

      // ========================================
      // MOUSE GLOW
      // ========================================

      if (mouse.active) {
        const gradient = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          160,
        );

        gradient.addColorStop(0, "rgba(255, 77, 0, 0.08)");

        gradient.addColorStop(0.45, "rgba(255, 77, 0, 0.025)");

        gradient.addColorStop(1, "rgba(255, 77, 0, 0)");

        ctx.beginPath();

        ctx.arc(mouse.x, mouse.y, 160, 0, Math.PI * 2);

        ctx.fillStyle = gradient;

        ctx.fill();
      }

      animationFrame = requestAnimationFrame(draw);
    };

    draw();

    // ==========================================
    // RESIZE
    // ==========================================

    const handleResize = () => {
      resizeCanvas();
    };

    window.addEventListener("resize", handleResize);

    // ==========================================
    // CLEANUP
    // ==========================================

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);

      window.removeEventListener("mouseleave", handleMouseLeave);

      window.removeEventListener("resize", handleResize);

      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}
