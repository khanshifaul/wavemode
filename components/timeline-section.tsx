"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import PsychedelicBackground from "@/components/ui/psychedelic-background";

gsap.registerPlugin(ScrollTrigger);

const milestones = [
    { year: "2021", title: "The Beginning", description: "First EP 'Genesis' released, marking the start of the journey." },
    { year: "2022", title: "Rising Waves", description: "International tour and collaboration with top electronic artists." },
    { year: "2023", title: "Neon Dreams", description: "Award-winning album 'Neon Dreams' tops the charts globally." },
    { year: "2024", title: "Future Sound", description: "Pioneering new audio-visual experiences with AI integration." },
];

export default function TimelineSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const lineRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const items = gsap.utils.toArray(".timeline-item");

        // Animate the vertical line
        gsap.fromTo(lineRef.current,
            { height: "0%" },
            {
                height: "100%",
                ease: "none",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top center",
                    end: "bottom center",
                    scrub: 1,
                }
            }
        );

        // Animate items
        items.forEach((item: any, index) => {
            gsap.fromTo(item,
                { opacity: 0, x: index % 2 === 0 ? -50 : 50 },
                {
                    opacity: 1,
                    x: 0,
                    duration: 1,
                    scrollTrigger: {
                        trigger: item,
                        start: "top 80%",
                        end: "bottom 60%",
                        toggleActions: "play none none reverse",
                    }
                }
            );
        });

    }, { scope: containerRef });

    return (
        <section id="timeline" ref={containerRef} className="relative py-32 overflow-hidden">
            <PsychedelicBackground colors={["bg-primary/20", "bg-secondary/20", "bg-purple-900/40"]} />
            <div className="container mx-auto px-4 relative z-10">
                <h2 className="text-4xl md:text-5xl font-bold text-center mb-20">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                        JOURNEY
                    </span>
                </h2>

                <div className="relative max-w-4xl mx-auto">
                    {/* Center Line */}
                    <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-white/5 rounded-full">
                        <div ref={lineRef} className="w-full bg-gradient-to-b from-primary to-secondary rounded-full shadow-[0_0_15px_rgba(var(--primary),0.5)]" />
                    </div>

                    <div className="space-y-24">
                        {milestones.map((milestone, index) => (
                            <div
                                key={index}
                                className={`timeline-item flex items-center justify-between w-full ${index % 2 === 0 ? "flex-row-reverse" : ""
                                    }`}
                            >
                                <div className="w-5/12" />

                                <div className="z-10 flex items-center justify-center w-8 h-8 rounded-full bg-background border-2 border-primary shadow-[0_0_10px_var(--color-primary)]">
                                    <div className="w-2 h-2 bg-primary rounded-full" />
                                </div>

                                <div className={`w-5/12 ${index % 2 === 0 ? "text-right" : "text-left"}`}>
                                    <div className="p-6 rounded-2xl bg-card border border-white/5 hover:border-primary/50 transition-colors duration-300 group">
                                        <span className="text-4xl font-bold text-white/10 group-hover:text-primary/20 transition-colors duration-300 block mb-2">
                                            {milestone.year}
                                        </span>
                                        <h3 className="text-xl font-bold mb-2 text-foreground">{milestone.title}</h3>
                                        <p className="text-muted-foreground">{milestone.description}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
