"use client";

import { motion } from "motion/react";

interface PsychedelicBackgroundProps {
    colors?: string[];
    className?: string;
}

export default function PsychedelicBackground({
    colors = ["bg-primary", "bg-secondary", "bg-purple-600"],
    className = ""
}: PsychedelicBackgroundProps) {
    return (
        <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
            {/* Blob 1 */}
            <motion.div
                animate={{
                    x: ["-20%", "20%", "-20%"],
                    y: ["-20%", "20%", "-20%"],
                    scale: [1, 1.2, 1],
                    rotate: [0, 180, 0],
                }}
                transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: "linear"
                }}
                className={`absolute top-0 left-0 w-[500px] h-[500px] rounded-full blur-[100px] opacity-20 ${colors[0]}`}
            />

            {/* Blob 2 */}
            <motion.div
                animate={{
                    x: ["20%", "-20%", "20%"],
                    y: ["20%", "-20%", "20%"],
                    scale: [1.2, 1, 1.2],
                    rotate: [180, 0, 180],
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear"
                }}
                className={`absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full blur-[120px] opacity-20 ${colors[1]}`}
            />

            {/* Blob 3 */}
            <motion.div
                animate={{
                    x: ["-20%", "50%", "-20%"],
                    y: ["50%", "-20%", "50%"],
                    scale: [1, 1.5, 1],
                }}
                transition={{
                    duration: 25,
                    repeat: Infinity,
                    ease: "linear"
                }}
                className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full blur-[90px] opacity-20 mix-blend-screen ${colors[2]}`}
            />
        </div>
    );
}
