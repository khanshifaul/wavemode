"use client";

import { Button } from "@/components/ui/button";
import { motion } from "motion/react";
import PsychedelicBackground from "@/components/ui/psychedelic-background";
import { FaEnvelope, FaDownload } from "react-icons/fa";

export default function ContactSection() {
    return (
        <section id="contact" className="h-screen flex items-center py-24 relative overflow-hidden bg-gradient-to-b from-black/80 to-black">
            <PsychedelicBackground colors={["bg-purple-900/20", "bg-black/80", "bg-indigo-950/40"]} />
            <div className="container mx-auto px-4 max-w-4xl text-center relative z-10">
                <div className="mb-16">
                    <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
                        <span className="text-white">CONTACT</span> <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                            MANAGEMENT
                        </span>
                    </h2>
                    <p className="text-muted-foreground text-lg">
                        For bookings, press, and general inquiries.
                    </p>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto"
                >
                    <div className="border border-white/5 p-8 rounded-2xl flex flex-col items-center justify-center hover:border-primary/30 transition-colors cursor-pointer group">
                        <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                            <FaEnvelope className="text-2xl text-white group-hover:text-primary transition-colors" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Bookings</h3>
                        <p className="text-muted-foreground">booking@wavemode.com</p>
                    </div>

                    <div className="border border-white/5 p-8 rounded-2xl flex flex-col items-center justify-center hover:border-secondary/30 transition-colors cursor-pointer group">
                        <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:bg-secondary/20 transition-colors">
                            <FaDownload className="text-2xl text-white group-hover:text-secondary transition-colors" />
                        </div>
                        <h3 className="text-xl font-bold mb-2 ">Press Kit</h3>
                        <Button variant="outline" className="mt-2 border-white/10 hover:bg-white/5 cursor-pointer">
                            Download EPK
                        </Button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
