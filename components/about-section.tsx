"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import PsychedelicBackground from "@/components/ui/psychedelic-background";

const stats = [
    { label: "Monthly Listeners", value: "2.5M+" },
    { label: "Global Streams", value: "150M+" },
    { label: "Countries Tour", value: "12" },
];

export default function AboutSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

    return (
        <section id="about" ref={containerRef} className="py-24 relative overflow-hidden">
            <PsychedelicBackground colors={["bg-indigo-900", "bg-purple-900", "bg-slate-900"]} />
            <div className="container mx-auto px-4 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Image Side */}
                    <div className="relative h-[600px] rounded-2xl overflow-hidden group">
                        <motion.div style={{ y }} className="absolute inset-0 w-full h-[120%] -top-[10%]">
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
                            <Image
                                src="/images/about/about_sonic_entity.png"
                                alt="WAVEMODE Sonic Entity"
                                fill
                                className="object-cover"
                                priority
                            />
                        </motion.div>

                        <div className="absolute bottom-8 left-8 z-20">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                            >
                                <h3 className="text-3xl font-heading font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-white">
                                    THE VISION
                                </h3>
                                <p className="text-white/80 mt-2 max-w-sm">
                                    Where analog soul meets digital precision.
                                </p>
                            </motion.div>
                        </div>
                    </div>

                    {/* Text Side */}
                    <motion.div
                        style={{ opacity }}
                        className="space-y-8"
                    >
                        <h2 className="text-4xl md:text-5xl font-heading font-bold">
                            <span className="text-primary"> redefining </span> <br />
                            AUDIO EXPERIENCE
                        </h2>

                        <div className="space-y-6 text-lg text-muted-foreground">
                            <p>
                                WAVEMODE isn't just an artist; it's a sonic entity. Born from the underground rave culture of 2020 and evolved through the digital renaissance, we craft soundscapes that bridge the gap between reality and the virtual.
                            </p>
                            <p>
                                Our mission is to create immersive audio-visual experiences that challenge the boundaries of what music can be. From AI-generated harmonies to reactive visuals, every release is a new experiment.
                            </p>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/10">
                            {stats.map((stat, index) => (
                                <div key={index}>
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.4 + index * 0.1 }}
                                    >
                                        <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                                        <div className="text-sm text-muted-foreground uppercase tracking-wider">{stat.label}</div>
                                    </motion.div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
