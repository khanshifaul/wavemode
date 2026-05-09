"use client";

import { useState } from "react";
import { usePlayer } from "@/components/providers/player-provider";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { motion, AnimatePresence } from "motion/react";
import { FaPlay, FaPause, FaStepForward, FaStepBackward, FaVolumeUp, FaVolumeMute } from "react-icons/fa";
import Visualizer from "./visualizer";
import LyricsPanel from "./lyrics-panel";

export default function AudioPlayer() {
    const { isPlaying, currentTrack, togglePlay, playNext, playPrevious, volume, setVolume, currentTime, duration, seek } = usePlayer();
    const [isLyricsOpen, setIsLyricsOpen] = useState(false);
    const [prevVolume, setPrevVolume] = useState(0.5);

    if (!currentTrack) return null;

    const formatTime = (time: number) => {
        if (isNaN(time)) return "0:00";
        const m = Math.floor(time / 60);
        const s = Math.floor(time % 60);
        return `${m}:${s.toString().padStart(2, '0')}`;
    };

    const toggleMute = () => {
        if (volume > 0) {
            setPrevVolume(volume);
            setVolume(0);
        } else {
            setVolume(prevVolume > 0 ? prevVolume : 0.5);
        }
    };

    return (
        <>
            <AnimatePresence>
            <motion.div
                initial={{ y: 100 }}
                animate={{ y: 0 }}
                exit={{ y: 100 }}
                className="fixed bottom-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-t border-white/10 p-4"
            >
                <div className="container mx-auto flex items-center justify-between gap-4">
                    {/* Track Info */}
                    <div className="flex items-center gap-4 w-1/3">
                        <div 
                            className={`w-12 h-12 rounded-md shadow-lg relative overflow-hidden ${currentTrack.cover?.startsWith('bg-') ? currentTrack.cover : ''}`}
                            style={!currentTrack.cover?.startsWith('bg-') ? {
                                backgroundImage: `url(${currentTrack.cover})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center'
                            } : {}}
                        >
                            {isPlaying && (
                                <div className="absolute inset-0 flex items-end justify-center gap-[2px] pb-1">
                                    {[1, 2, 3, 4].map((i) => (
                                        <motion.div
                                            key={i}
                                            className="w-1 bg-white"
                                            animate={{ height: ["20%", "80%", "20%"] }}
                                            transition={{ duration: 0.5 + i * 0.1, repeat: Infinity }}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>
                        <div className="overflow-hidden">
                            <h4 className="font-bold text-sm truncate">{currentTrack.title}</h4>
                            <p className="text-xs text-muted-foreground truncate">{currentTrack.artist}</p>
                        </div>
                    </div>

                    {/* Controls & Progress */}
                    <div className="flex flex-col items-center justify-center gap-2 w-1/2 md:w-1/3">
                        <div className="flex items-center gap-4">
                            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-white h-8 w-8" onClick={playPrevious}>
                                <FaStepBackward className="text-xs" />
                            </Button>
                            <Button
                                size="icon"
                                className="rounded-full w-8 h-8 bg-primary hover:bg-primary/90 text-primary-foreground"
                                onClick={togglePlay}
                            >
                                {isPlaying ? <FaPause className="text-xs" /> : <FaPlay className="ml-1 text-xs" />}
                            </Button>
                            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-white h-8 w-8" onClick={playNext}>
                                <FaStepForward className="text-xs" />
                            </Button>
                        </div>
                        <div className="flex items-center gap-2 w-full max-w-md">
                            <span className="text-[10px] text-muted-foreground w-8 text-right">{formatTime(currentTime)}</span>
                            <Slider
                                value={[currentTime]}
                                max={duration || 100}
                                step={1}
                                className="flex-1"
                                onValueChange={(val) => seek(val[0])}
                            />
                            <span className="text-[10px] text-muted-foreground w-8">{formatTime(duration)}</span>
                        </div>
                    </div>

                    {/* Volume / Extra */}
                    <div className="flex items-center justify-end gap-4 w-1/4 hidden md:flex">
                        <Button 
                            variant="ghost" 
                            size="sm" 
                            className={`text-xs ${isLyricsOpen ? 'text-primary' : 'text-muted-foreground hover:text-white'}`}
                            onClick={() => setIsLyricsOpen(!isLyricsOpen)}
                        >
                            LYRICS
                        </Button>
                        <div className="flex items-center gap-2">
                            <button onClick={toggleMute} className="text-muted-foreground hover:text-white transition-colors">
                                {volume === 0 ? <FaVolumeMute className="text-xs" /> : <FaVolumeUp className="text-xs" />}
                            </button>
                            <Slider
                                value={[volume * 100]}
                                max={100}
                                step={1}
                                className="w-24"
                                onValueChange={(val) => setVolume(val[0] / 100)}
                            />
                        </div>
                    </div>
                </div>
            </motion.div>
            </AnimatePresence>
            
            <Visualizer />
            <LyricsPanel isOpen={isLyricsOpen} onClose={() => setIsLyricsOpen(false)} track={currentTrack} />
        </>
    );
}
