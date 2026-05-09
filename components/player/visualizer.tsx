"use client";

import { useEffect, useRef } from "react";
import { usePlayer } from "@/components/providers/player-provider";

export default function Visualizer() {
    const { isPlaying, getFrequencyData } = usePlayer();
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const requestRef = useRef<number | null>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const renderFrame = () => {
            const data = getFrequencyData();
            const width = canvas.width;
            const height = canvas.height;

            ctx.clearRect(0, 0, width, height);

            if (data && data.length > 0) {
                const barWidth = (width / data.length) * 2.5;
                let barHeight;
                let x = 0;

                for (let i = 0; i < data.length; i++) {
                    barHeight = data[i] * (height / 255); // scale height to canvas
                    
                    // Neon cyan to purple gradient
                    const r = barHeight + (25 * (i / data.length));
                    const g = 200 * (i / data.length);
                    const b = 255;

                    ctx.fillStyle = `rgba(${r},${g},${b}, 0.8)`;
                    ctx.fillRect(x, height - barHeight, barWidth, barHeight);
                    x += barWidth + 1;
                }
            }

            if (isPlaying) {
                requestRef.current = requestAnimationFrame(renderFrame);
            }
        };

        if (isPlaying) {
            requestRef.current = requestAnimationFrame(renderFrame);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }

        return () => {
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
        };
    }, [isPlaying, getFrequencyData]);

    // Handle Resize
    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current) {
                canvasRef.current.width = window.innerWidth;
                // Make visualizer take bottom half of screen
                canvasRef.current.height = window.innerHeight / 2;
            }
        };
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <div className="fixed bottom-0 left-0 right-0 z-0 pointer-events-none opacity-30 mix-blend-screen flex items-end">
            <canvas ref={canvasRef} className="w-full" />
        </div>
    );
}
