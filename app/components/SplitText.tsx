"use client";

import { motion } from "framer-motion";

export default function SplitText({
  text,
  className,
  by = "char",
  delay = 0,
  stagger = 0.03,
  once = true,
  as: Tag = "span",
}: {
  text: string;
  className?: string;
  by?: "char" | "word";
  delay?: number;
  stagger?: number;
  once?: boolean;
  as?: "span" | "h1" | "h2" | "h3" | "p";
}) {
  const pieces = by === "char" ? text.split("") : text.split(" ");

  return (
    <Tag className={className} aria-label={text}>
      <span aria-hidden="true" className="inline-block">
        {pieces.map((piece, i) => (
          <motion.span
            key={i}
            className="inline-block"
            initial={{ opacity: 0, y: "0.6em" }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once, amount: 0.6 }}
            transition={{
              duration: 0.55,
              delay: delay + i * stagger,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {piece === " " ? "\u00A0" : piece}
            {by === "word" && i < pieces.length - 1 ? "\u00A0" : ""}
          </motion.span>
        ))}
      </span>
    </Tag>
  );
}