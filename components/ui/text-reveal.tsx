"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";

interface TextRevealProps {
    children: string;
    className?: string;
    delay?: number;
    duration?: number;
    once?: boolean;
}

export default function TextReveal({
    children,
    className,
    delay = 0,
    duration = 0.5,
    once = true
}: TextRevealProps) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once });

    const words = children.split(" ");

    return (
        <span ref={ref} className={className}>
            {words.map((word, i) => (
                <span key={i} className="inline-block overflow-hidden mr-[0.2em] -mb-[0.1em] align-bottom">
                    <motion.span
                        className="inline-block"
                        initial={{ y: "110%" }}
                        animate={isInView ? { y: 0 } : { y: "110%" }}
                        transition={{
                            duration: duration,
                            ease: [0.33, 1, 0.68, 1], // Custom cubic-bezier for snappy feel
                            delay: delay + i * 0.05,
                        }}
                    >
                        {word}
                    </motion.span>
                </span>
            ))}
        </span>
    );
}
