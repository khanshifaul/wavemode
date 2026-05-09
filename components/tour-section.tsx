"use client";

import { motion } from "motion/react";
import MagneticButton from "@/components/ui/magnetic-button";
import PsychedelicBackground from "@/components/ui/psychedelic-background";
import { FaTicketAlt, FaMapMarkerAlt } from "react-icons/fa";

const tourDates = [
    {
        date: "DEC 12",
        city: "LONDON",
        venue: "Fabric",
        country: "UK",
        theme: "bg-gradient-to-br from-slate-900 via-red-950 to-black",
        accent: "text-red-500"
    },
    {
        date: "DEC 15",
        city: "BERLIN",
        venue: "Berghain",
        country: "Germany",
        theme: "bg-gradient-to-br from-zinc-900 via-black to-zinc-900",
        accent: "text-green-500"
    },
    {
        date: "DEC 18",
        city: "AMSTERDAM",
        venue: "Shelter",
        country: "Netherlands",
        theme: "bg-gradient-to-br from-orange-950 via-black to-orange-900",
        accent: "text-orange-500"
    },
    {
        date: "JAN 05",
        city: "TOKYO",
        venue: "Womb",
        country: "Japan",
        theme: "bg-gradient-to-br from-fuchsia-950 via-purple-900 to-blue-900",
        accent: "text-pink-500"
    },
    {
        date: "JAN 12",
        city: "SEOUL",
        venue: "Faust",
        country: "South Korea",
        theme: "bg-gradient-to-br from-slate-800 via-cyan-950 to-slate-900",
        accent: "text-cyan-400"
    },
    {
        date: "FEB 01",
        city: "NEW YORK",
        venue: "Basement",
        country: "USA",
        theme: "bg-gradient-to-br from-stone-900 via-amber-950 to-stone-950",
        accent: "text-amber-500"
    },
    {
        date: "FEB 08",
        city: "LOS ANGELES",
        venue: "Exchange",
        country: "USA",
        theme: "bg-gradient-to-br from-purple-900 via-orange-900 to-rose-900",
        accent: "text-purple-400"
    }
];

export default function TourSection() {
    return (
        <section id="tour" className="min-h-screen flex items-center justify-center py-24 relative overflow-hidden bg-gradient-to-b from-black/50 to-black/80">
            <PsychedelicBackground colors={["bg-orange-600/20", "bg-red-900/30", "bg-amber-700/20"]} />
            <div className="container mx-auto px-4 max-w-7xl relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-7xl font-heading font-bold mb-4 text-white tracking-tighter">
                        WORLD <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">TOUR</span>
                    </h2>
                    <p className="text-muted-foreground text-xl tracking-widest font-light">2024 / 2025</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {tourDates.map((tour, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ margin: "-50px" }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className={`group relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/5 ${tour.theme} shadow-lg hover:shadow-2xl transition-all duration-500`}
                        >
                            {/* Noise Texture Overlay */}
                            <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

                            {/* Hover Gradient Shine */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
                                {/* Header */}
                                <div className="flex justify-between items-start">
                                    <span className="text-3xl font-heading font-bold text-white/90 border-b-2 border-white/20 pb-1">
                                        {tour.date}
                                    </span>
                                    <span className="text-xs font-mono uppercase tracking-widest text-white/50 border border-white/20 px-2 py-1 rounded-full">
                                        {tour.country}
                                    </span>
                                </div>

                                {/* Center City Name */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center px-4">
                                    <h3 className={`text-4xl md:text-5xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/0 group-hover:to-white/50 transition-all duration-300 ${tour.accent} drop-shadow-lg`}>
                                        {tour.city}
                                    </h3>
                                    {/* Glitch Effect Duplicate on Hover */}
                                    <h3 className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-4xl md:text-5xl font-black italic tracking-tighter text-white opacity-0 group-hover:opacity-20 blur-sm scale-110 duration-300 pointer-events-none`}>
                                        {tour.city}
                                    </h3>
                                </div>

                                {/* Footer Info & Button */}
                                <div className="flex flex-col gap-4">
                                    <div className="flex items-center gap-2 text-white/70 group-hover:text-white transition-colors">
                                        <FaMapMarkerAlt className={tour.accent} />
                                        <span className="text-lg font-medium">{tour.venue}</span>
                                    </div>

                                    <div className="transform translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 ease-out">
                                        <MagneticButton className="w-full bg-white text-black hover:bg-primary hover:text-white font-bold py-3 rounded-full shadow-lg">
                                            <FaTicketAlt className="mr-2" /> GET TICKETS
                                        </MagneticButton>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
