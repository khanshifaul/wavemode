"use client";

import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";
import { FaTimes } from "react-icons/fa";
import { lyrics } from "@/lib/lyrics";

export default function LyricsPanel({ isOpen, onClose, track }: { isOpen: boolean, onClose: () => void, track: any }) {
    const trackLyrics = track?.title ? lyrics[track.title] || "Instrumental / Lyrics not available." : "";
    const lines = trackLyrics.split('\n');

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "100%" }}
                    transition={{ type: "spring", damping: 25, stiffness: 200 }}
                    className="fixed inset-0 z-40 bg-black/80 backdrop-blur-3xl pt-24 pb-32 px-4 md:px-12 overflow-y-auto"
                >
                    <div className="container mx-auto max-w-3xl relative">
                        <div className="flex justify-between items-center mb-12 sticky top-0 bg-black/50 backdrop-blur-xl py-4 z-10 border-b border-white/10">
                            <div>
                                <h2 className="text-3xl md:text-5xl font-bold font-heading">{track?.title}</h2>
                                <p className="text-primary text-xl mt-2">{track?.artist}</p>
                            </div>
                            <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full w-12 h-12 bg-white/10 hover:bg-white/20 text-white">
                                <FaTimes className="text-xl" />
                            </Button>
                        </div>

                        <div className="space-y-6 text-xl md:text-3xl font-medium text-white/80 pb-20">
                            {lines.map((line: string, i: number) => (
                                <p key={i} className={line.trim() === "" ? "h-6" : "hover:text-white transition-colors cursor-default"}>
                                    {line}
                                </p>
                            ))}
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
