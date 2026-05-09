"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { FaPlay, FaSpotify, FaApple } from "react-icons/fa";
import { usePlayer } from "@/components/providers/player-provider";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const albums = [
    {
        title: "Neon Drift",
        year: "2024",
        cover: "/images/albums/album_neon_drift.png",
        tracks: [
            { title: "Neon Static Pulse", file: "/audio/albums/neon-drift/neon_static_pulse.mp3" },
            { title: "Liquid Chrome Tears", file: "/audio/albums/neon-drift/liquid_chrome_tears.mp3" },
            { title: "Cooling Rack Upload", file: "/audio/albums/neon-drift/cooling_rack_upload.mp3" },
        ],
    },
    {
        title: "Etherial Void",
        year: "2023",
        cover: "/images/albums/album_etherial_void.png",
        tracks: [
            { title: "Abyss", file: "/audio/albums/etherial-void/abyss.mp3" },
            { title: "Echoes", file: "/audio/albums/etherial-void/echoes.mp3" },
            { title: "Silence", file: "/audio/albums/etherial-void/silence.mp3" },
        ],
    },
    {
        title: "Cyber Pulse",
        year: "2024",
        cover: "/images/albums/album_cyber_pulse.png",
        tracks: [
            { title: "Digital Pulse", file: "/audio/albums/cyber-pulse/digital_pulse.mp3" },
            { title: "Network", file: "/audio/albums/cyber-pulse/network.mp3" },
            { title: "Frequency", file: "/audio/albums/cyber-pulse/frequency.mp3" },
        ],
    },
    {
        title: "Digital Dreams",
        year: "2023",
        cover: "/images/albums/album_digital_dreams.png",
        tracks: [
            { title: "Sleep", file: "/audio/albums/digital-dreams/sleep.mp3" },
            { title: "Dream", file: "/audio/albums/digital-dreams/dream.mp3" },
            { title: "Awake", file: "/audio/albums/digital-dreams/awake.mp3" },
        ],
    },
    {
        title: "Flux State",
        year: "2022",
        cover: "/images/albums/album_flux_state.png",
        tracks: [
            { title: "Flow", file: "/audio/albums/flux-state/flow.mp3" },
            { title: "Change", file: "/audio/albums/flux-state/change.mp3" },
            { title: "Static", file: "/audio/albums/flux-state/static.mp3" },
        ],
    },
    {
        title: "Spectrum Rhythms",
        year: "2022",
        cover: "/images/albums/album_spectrum_rhythms.png",
        tracks: [
            { title: "Color", file: "/audio/albums/spectrum-rhythms/color.mp3" },
            { title: "Light", file: "/audio/albums/spectrum-rhythms/light.mp3" },
            { title: "Shadow", file: "/audio/albums/spectrum-rhythms/shadow.mp3" },
        ],
    },
    {
        title: "Quantum Echo",
        year: "2021",
        cover: "/images/albums/album_quantum_echo.png",
        tracks: [
            { title: "Wave", file: "/audio/albums/quantum-echo/wave.mp3" },
            { title: "Particle", file: "/audio/albums/quantum-echo/particle.mp3" },
            { title: "Entanglement", file: "/audio/albums/quantum-echo/entanglement.mp3" },
        ],
    },
    {
        title: "Aurora Future",
        year: "2021",
        cover: "/images/albums/album_aurora_future.png",
        tracks: [
            { title: "Sky", file: "/audio/albums/aurora-future/sky.mp3" },
            { title: "Light", file: "/audio/albums/aurora-future/light.mp3" },
            { title: "Horizon", file: "/audio/albums/aurora-future/horizon.mp3" },
        ],
    },
    {
        title: "Infinite Vox",
        year: "2020",
        cover: "/images/albums/album_infinite_vox.png",
        tracks: [
            { title: "Voice", file: "/audio/albums/infinite-vox/voice.mp3" },
            { title: "Sound", file: "/audio/albums/infinite-vox/sound.mp3" },
            { title: "Silence", file: "/audio/albums/infinite-vox/silence.mp3" },
        ],
    },
];

export default function DiscographyCarousel() {
    const containerRef = useRef<HTMLDivElement>(null);
    const sliderRef = useRef<HTMLDivElement>(null);
    const { playTrack, currentTrack, isPlaying, togglePlay } = usePlayer();

    useGSAP(() => {
        const slider = sliderRef.current;
        if (!slider) return;

        // Use deterministic math instead of DOM scrollWidth which can be buggy before images/fonts load
        const cardWidth = window.innerWidth >= 768 ? 600 : window.innerWidth * 0.8;
        const gap = 48; // gap-12 = 3rem = 48px
        const scrollDistance = (albums.length - 1) * (cardWidth + gap);

        gsap.to(slider, {
            x: -scrollDistance,
            ease: "none",
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: `+=${scrollDistance}`,
                scrub: 1,
                pin: true,
                anticipatePin: 1,
                snap: {
                    snapTo: 1 / (albums.length - 1),
                    duration: { min: 0.2, max: 0.3 },
                    delay: 0.1,
                    ease: "power1.inOut",
                }
            }
        });
    }, { scope: containerRef });

    const getAlbumPlaylist = (album: any) => {
        return album.tracks.map((t: any) => ({
            title: t.title,
            artist: "WAVEMODE",
            cover: album.cover,
            src: t.file,
        }));
    };

    const handlePlayClick = (album: any) => {
        const playlist = getAlbumPlaylist(album);
        const isAlbumPlaying = album.tracks.some((t: any) => t.title === currentTrack?.title);
        if (isAlbumPlaying) {
            togglePlay();
        } else {
            playTrack(playlist[0], playlist);
        }
    };

    const playSpecificTrack = (album: any, track: any, e: React.MouseEvent) => {
        e.stopPropagation();
        const playlist = getAlbumPlaylist(album);
        const trackToPlay = playlist.find((t: any) => t.title === track.title);
        if (currentTrack?.title === track.title) {
            togglePlay();
        } else if (trackToPlay) {
            playTrack(trackToPlay, playlist);
        }
    };

    return (
        <section id="music" ref={containerRef} className="dark:bg-black/50 overflow-hidden relative">
            <div className="h-screen flex flex-col justify-center">
                <div className="container mx-auto px-4 pt-32 text-center">
                    <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                            DISCOGRAPHY
                        </span>
                    </h2>
                    <p className="text-muted-foreground">Scroll down to explore releases</p>
                </div>

                {/* Precise padding to perfectly center first and last items */}
                <div ref={sliderRef} className="flex gap-12 px-[10vw] md:px-[calc(50vw-300px)] w-max items-center h-full">
                    {albums.map((album, index) => (
                        <div key={index} className="w-[80vw] md:w-[500px] shrink-0">
                            <motion.div
                                whileHover={{ scale: 1.02 }}
                                className="relative group cursor-pointer"
                            >
                                {/* Album Card - Added shadow-psychedelic here */}
                                <div
                                    className={`aspect-square rounded-2xl overflow-hidden relative shadow-psychedelic ${album.cover.startsWith('bg-') ? album.cover : ''}`}
                                    style={!album.cover.startsWith('bg-') ? {
                                        backgroundImage: `url(${album.cover})`,
                                        backgroundSize: 'cover',
                                        backgroundPosition: 'center'
                                    } : {}}
                                >
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />

                                    {/* Content Overlay */}
                                    <div className="absolute inset-0 p-8 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                            <div className="flex gap-2 mb-4">
                                                <Button size="icon" className="rounded-full bg-green-500 hover:bg-green-600 text-black">
                                                    <FaSpotify />
                                                </Button>
                                                <Button size="icon" className="rounded-full bg-white hover:bg-gray-200 text-black">
                                                    <FaApple />
                                                </Button>
                                            </div>
                                            <ul className="space-y-1 text-sm text-white/80 pointer-events-auto">
                                                {album.tracks.map((track: any, i: number) => (
                                                    <li
                                                        key={i}
                                                        className={`flex items-center gap-2 cursor-pointer hover:text-white transition-colors ${currentTrack?.title === track.title ? 'text-primary' : ''}`}
                                                        onClick={(e) => playSpecificTrack(album, track, e)}
                                                    >
                                                        <span className="text-xs opacity-50">{i + 1}</span>
                                                        <span>{track.title}</span>
                                                        {currentTrack?.title === track.title && isPlaying && (
                                                            <motion.div className="flex gap-[2px] h-3 ml-auto items-end">
                                                                <motion.div animate={{ height: [4, 10, 4] }} transition={{ repeat: Infinity, duration: 0.5 }} className="w-[2px] bg-primary" />
                                                                <motion.div animate={{ height: [8, 4, 8] }} transition={{ repeat: Infinity, duration: 0.4 }} className="w-[2px] bg-primary" />
                                                                <motion.div animate={{ height: [5, 8, 5] }} transition={{ repeat: Infinity, duration: 0.6 }} className="w-[2px] bg-primary" />
                                                            </motion.div>
                                                        )}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>

                                    {/* Center Play Button */}
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                                        <div
                                            className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 pointer-events-auto cursor-pointer hover:scale-110 transition-transform"
                                            onClick={() => handlePlayClick(album)}
                                        >
                                            {album.tracks.some((t: any) => t.title === currentTrack?.title) && isPlaying ? (
                                                <div className="flex gap-1 h-6 items-end">
                                                    <motion.div animate={{ height: [10, 24, 10] }} transition={{ repeat: Infinity, duration: 0.5 }} className="w-1 bg-white" />
                                                    <motion.div animate={{ height: [16, 8, 16] }} transition={{ repeat: Infinity, duration: 0.4 }} className="w-1 bg-white" />
                                                    <motion.div animate={{ height: [12, 20, 12] }} transition={{ repeat: Infinity, duration: 0.6 }} className="w-1 bg-white" />
                                                </div>
                                            ) : (
                                                <FaPlay className="ml-1 text-white text-2xl" />
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Info below card */}
                                <div className="mt-6 text-center">
                                    <h3 className="text-3xl font-heading font-bold">{album.title}</h3>
                                    <p className="text-primary text-xl">{album.year}</p>
                                </div>
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
