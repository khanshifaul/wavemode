"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { Button } from "@/components/ui/button";
import AudioWave from "@/components/ui/audio-wave";
import MagneticButton from "@/components/ui/magnetic-button";
import TextReveal from "@/components/ui/text-reveal";
import { useRef } from "react";
import { FaPlay } from "react-icons/fa";

export default function HeroSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollY } = useScroll();
    const y = useTransform(scrollY, [0, 500], [0, 200]);
    const opacity = useTransform(scrollY, [0, 300], [1, 0]);

    return (
        <section
            ref={containerRef}
            className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
        >
            {/* Background Elements */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/10 via-background to-background z-0" />
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[100px] animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px] animate-pulse delay-1000" />

            <div className="container relative z-10 grid lg:grid-cols-2 gap-12 items-center">
                {/* Text Content */}
                <motion.div
                    style={{ y, opacity }}
                    className="space-y-8 text-center lg:text-left"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-sm md:text-base font-medium tracking-[0.5em] text-primary uppercase mb-4">
                            New Release
                        </h2>
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold tracking-tighter leading-none mb-6">
                            <TextReveal delay={0.1}>NEON</TextReveal> <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary text-glow">
                                <TextReveal delay={0.3}>GENESIS</TextReveal>
                            </span>
                        </h1>
                        <p className="text-lg md:text-xl text-muted-foreground max-w-lg mx-auto lg:mx-0">
                            Experience the future of sound. A journey through digital landscapes and analog dreams.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
                    >
                        <MagneticButton size="lg" className="rounded-full px-8 text-lg h-14 bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_30px_-5px_var(--color-primary)]" onClick={() => document.getElementById('music')?.scrollIntoView({ behavior: 'smooth' })}>
                            <FaPlay className="mr-2 text-sm" /> Listen Now
                        </MagneticButton>
                        <MagneticButton size="lg" variant="outline" className="rounded-full px-8 text-lg h-14 border-white/10 hover:bg-white/5" onClick={() => document.getElementById('music')?.scrollIntoView({ behavior: 'smooth' })}>
                            View Discography
                        </MagneticButton>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="pt-8"
                    >
                        <AudioWave />
                    </motion.div>
                </motion.div>

                {/* Floating Artwork */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8, rotateY: -30 }}
                    animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                    transition={{ duration: 1, ease: "backOut" }}
                    className="relative perspective-1000 group"
                >
                    <motion.div
                        animate={{
                            y: [0, -20, 0],
                            rotateZ: [0, 2, 0]
                        }}
                        transition={{
                            duration: 6,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="relative w-full max-w-md mx-auto aspect-square shadow-psychedelic rounded-xl"
                    >
                        {/* Glow behind */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary to-secondary rounded-xl blur-2xl opacity-40 group-hover:opacity-60 transition-opacity duration-500" />

                        {/* Album Art */}
                        <div className="relative w-full h-full bg-black rounded-xl border border-white/10 overflow-hidden shadow-2xl transform transition-transform duration-500 group-hover:scale-[1.02] group-hover:rotate-y-6">
                            {/* Placeholder for actual image, using CSS pattern for now */}
                            <div className="absolute inset-0 bg-zinc-900 flex items-center justify-center">
                                <div className="w-full h-full bg-[linear-gradient(45deg,transparent_25%,rgba(68,68,68,.2)_50%,transparent_75%,transparent_100%)] bg-[length:20px_20px]" />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-32 h-32 rounded-full border-4 border-white/20 flex items-center justify-center">
                                        <div className="w-4 h-4 bg-white/50 rounded-full" />
                                    </div>
                                </div>
                                <span className="absolute bottom-8 left-8 text-2xl font-bold text-white/20 tracking-widest">WAVEMODE</span>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
