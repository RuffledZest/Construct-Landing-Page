"use client";

import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLoader } from "./loader-provider";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

// 34 seconds * 30fps = 1020 frames exactly. 
// ffmpeg extraction might yield a few extra or fewer depending on actual duration/framerate rounding,
// but 1020 is a safe target for a 34s clip. Let's use 1021 to cover the 0-indexed nature.
const TOTAL_FRAMES = 1021;

export default function ScrollVideo() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const { imageCache, isLoading } = useLoader();

    // Set canvas dimensions and draw first frame when loader finishes
    useEffect(() => {
        if (!isLoading && imageCache.length > 0 && canvasRef.current) {
            const ctx = canvasRef.current.getContext("2d");
            canvasRef.current.width = imageCache[0].width || 1920;
            canvasRef.current.height = imageCache[0].height || 1080;
            if (ctx) ctx.drawImage(imageCache[0], 0, 0);
        }
    }, [isLoading, imageCache]);

    useGSAP(
        () => {
            const canvas = canvasRef.current;
            const container = containerRef.current;

            if (!canvas || !container || imageCache.length === 0 || isLoading) return;

            const ctx = canvas.getContext("2d");
            if (!ctx) return;

            let currentFrameIndex = -1;

            const renderFrame = (progress: number) => {
                // Calculate next frame index based on scroll progress
                // Clamp between 0 and TOTAL_FRAMES - 1
                let nextFrameIndex = Math.floor(progress * TOTAL_FRAMES);
                if (nextFrameIndex >= TOTAL_FRAMES) nextFrameIndex = TOTAL_FRAMES - 1;
                if (nextFrameIndex < 0) nextFrameIndex = 0;

                // Only draw if frame actually changed relative to clamped progression
                if (currentFrameIndex !== nextFrameIndex) {
                    const imgToDraw = imageCache[nextFrameIndex];
                    if (imgToDraw && imgToDraw.complete && imgToDraw.naturalWidth > 0) {
                        ctx.drawImage(imgToDraw, 0, 0, canvas.width, canvas.height);
                    }
                    currentFrameIndex = nextFrameIndex;
                }
            };

            ScrollTrigger.create({
                trigger: container,
                start: "top top",
                end: "+=3000",
                pin: true,
                scrub: 0.5, // Smooth scrubbing value (0.5s catchup) often feels best for sequences
                onUpdate: (self) => {
                    renderFrame(self.progress);
                },
            });

            // Force initial render just in case ScrollTrigger doesn't fire update immediately at 0
            renderFrame(0);

            // Re-calculate layout to address shifting issues when loading finishes without a resize event.
            // A slight delay is crucial here because React might need a frame or two to apply final DOM sizes 
            // after the global loader dismounts or custom fonts finish loading.
            const timers = [
                setTimeout(() => ScrollTrigger.refresh(), 100),
                setTimeout(() => ScrollTrigger.refresh(), 500),
                setTimeout(() => ScrollTrigger.refresh(), 1000),
            ];

            return () => {
                timers.forEach(clearTimeout);
                ScrollTrigger.getAll().forEach(t => t.kill());
            };
        },
        { scope: containerRef, dependencies: [!isLoading, imageCache.length] }
    );

    return (
        <div
            ref={containerRef}
            className="relative flex  w-full  items-center justify-center overflow-hidden bg-black"
        >
            <canvas
                ref={canvasRef}
                className="h-full w-full object-cover"
            // Ensure dimensions fill the screen, but maintain aspect ratio via CSS object-cover
            />
        </div>
    );
}
