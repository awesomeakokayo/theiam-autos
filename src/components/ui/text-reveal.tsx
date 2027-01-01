"use client";

import { Fragment } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

export type TextRevealSegment = {
  text: string;
  className?: string;
  block?: boolean;
  underline?: boolean;
};

type TextRevealTag = "h1" | "h2" | "h3" | "p";

const wordVariants: Variants = {
  hidden: { opacity: 0, y: "0.28em" },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: [0.16, 1, 0.3, 1] },
  },
};

export function TextReveal({
  segments,
  as = "p",
  className,
  delay = 0,
  stagger = 0.055,
}: {
  segments: TextRevealSegment[];
  as?: TextRevealTag;
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const reduce = useReducedMotion();
  const Tag = as;
  const MotionTag = motion[as] as typeof motion.div;

  const content = segments.map((segment, segmentIndex) => {
    const words = segment.text.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) return null;

    const next = segments[segmentIndex + 1];
    const inlineGap = !segment.block && next && !next.block ? " " : null;

    const wordsNode = words.map((word, index) => {
      const isLast = index === words.length - 1;
      // An underlined word carries its trailing space inside the inline-block so
      // the rule stays continuous across words. A <wbr> keeps the line break.
      const wordText = segment.underline && !isLast ? `${word} ` : word;
      const wordClass = cn(
        "inline-block",
        segment.underline && "signal-underline",
        segment.underline && "whitespace-pre",
      );

      return (
        <Fragment key={`${word}-${index}`}>
          {reduce ? (
            <span data-reveal className={wordClass}>
              {wordText}
            </span>
          ) : (
            <motion.span
              data-reveal
              className={wordClass}
              variants={wordVariants}
            >
              {wordText}
            </motion.span>
          )}
          {!isLast ? (segment.underline ? <wbr /> : " ") : null}
        </Fragment>
      );
    });

    const wrapperClass = cn(segment.block && "block", segment.className);
    const hasWrapper = segment.block || Boolean(segment.className);

    return (
      <Fragment key={segmentIndex}>
        {hasWrapper ? (
          <span className={wrapperClass}>{wordsNode}</span>
        ) : (
          wordsNode
        )}
        {inlineGap}
      </Fragment>
    );
  });

  if (reduce) {
    return <Tag className={className}>{content}</Tag>;
  }

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={containerVariants}
    >
      {content}
    </MotionTag>
  );
}
