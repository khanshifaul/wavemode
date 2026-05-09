"use client";

import React, { createContext, useContext, useState, useRef, useEffect } from "react";

type Track = {
    title: string;
    artist: string;
    cover: string;
    src?: string; // Optional for now
};

type PlayerContextType = {
    isPlaying: boolean;
    currentTrack: Track | null;
    togglePlay: () => void;
    playTrack: (track: Track, newPlaylist?: Track[]) => void;
    playNext: () => void;
    playPrevious: () => void;
    volume: number;
    setVolume: (volume: number) => void;
    currentTime: number;
    duration: number;
    seek: (time: number) => void;
    getFrequencyData: () => Uint8Array;
};

const PlayerContext = createContext<PlayerContextType | undefined>(undefined);

export function PlayerProvider({ children }: { children: React.ReactNode }) {
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
    const [playlist, setPlaylist] = useState<Track[]>([]);
    const [volume, setVolume] = useState(0.5);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const audioContextRef = useRef<AudioContext | null>(null);
    const analyserRef = useRef<AnalyserNode | null>(null);

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.volume = volume;
        }
    }, [volume]);

    useEffect(() => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.play().catch(e => {
                    console.warn(`Simulating playback. Audio file not found: ${currentTrack?.src}`);
                });
            } else {
                audioRef.current.pause();
            }
        }
    }, [isPlaying, currentTrack]);

    const initAudioContext = () => {
        if (!audioContextRef.current && audioRef.current) {
            try {
                const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
                const analyser = ctx.createAnalyser();
                analyser.fftSize = 256;
                const source = ctx.createMediaElementSource(audioRef.current);
                source.connect(analyser);
                analyser.connect(ctx.destination);
                
                audioContextRef.current = ctx;
                analyserRef.current = analyser;
            } catch (e) {
                console.warn("AudioContext initialization failed:", e);
            }
        }
        if (audioContextRef.current?.state === 'suspended') {
            audioContextRef.current.resume();
        }
    };

    const getFrequencyData = () => {
        if (!analyserRef.current) return new Uint8Array(0);
        const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
        analyserRef.current.getByteFrequencyData(dataArray);
        return dataArray;
    };

    const seek = (time: number) => {
        if (audioRef.current) {
            audioRef.current.currentTime = time;
            setCurrentTime(time);
        }
    };

    const togglePlay = () => {
        if (!currentTrack) return;
        initAudioContext();
        setIsPlaying(!isPlaying);
    };

    const playTrack = (track: Track, newPlaylist?: Track[]) => {
        initAudioContext();
        if (newPlaylist) setPlaylist(newPlaylist);
        setCurrentTrack(track);
        setIsPlaying(true);
    };

    const playNext = () => {
        if (!currentTrack || playlist.length === 0) return;
        const currentIndex = playlist.findIndex(t => t.title === currentTrack.title);
        if (currentIndex === -1 || currentIndex === playlist.length - 1) {
            playTrack(playlist[0]);
        } else {
            playTrack(playlist[currentIndex + 1]);
        }
    };

    const playPrevious = () => {
        if (!currentTrack || playlist.length === 0) return;
        const currentIndex = playlist.findIndex(t => t.title === currentTrack.title);
        if (currentIndex === -1 || currentIndex === 0) {
            playTrack(playlist[playlist.length - 1]);
        } else {
            playTrack(playlist[currentIndex - 1]);
        }
    };

    return (
        <PlayerContext.Provider
            value={{
                isPlaying,
                currentTrack,
                togglePlay,
                playTrack,
                playNext,
                playPrevious,
                volume,
                setVolume,
                currentTime,
                duration,
                seek,
                getFrequencyData,
            }}
        >
            {children}
            <audio 
                ref={audioRef} 
                src={currentTrack?.src} 
                crossOrigin="anonymous"
                onEnded={playNext} 
                onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
            />
        </PlayerContext.Provider>
    );
}

export function usePlayer() {
    const context = useContext(PlayerContext);
    if (context === undefined) {
        throw new Error("usePlayer must be used within a PlayerProvider");
    }
    return context;
}
