"use client";

import React, { createContext, useContext, useEffect, useState, useRef } from "react";

// Total frames + 1 video
const TOTAL_FRAMES = 1021;
const TOTAL_ASSETS = TOTAL_FRAMES + 1;

interface LoaderContextType {
    isLoading: boolean;
    progress: number;
    imageCache: HTMLImageElement[];
}

const LoaderContext = createContext<LoaderContextType>({
    isLoading: true,
    progress: 0,
    imageCache: [],
});

export const useLoader = () => useContext(LoaderContext);

export function LoaderProvider({ children }: { children: React.ReactNode }) {
    const [isLoading, setIsLoading] = useState(true);
    const [progress, setProgress] = useState(0);
    const imageCache = useRef<HTMLImageElement[]>([]);
    const loadingStarted = useRef(false);

    useEffect(() => {
        if (loadingStarted.current) return;
        loadingStarted.current = true;

        let loadedCount = 0;
        const cache: HTMLImageElement[] = [];

        const updateProgress = () => {
            loadedCount++;
            const currentProgress = Math.floor((loadedCount / TOTAL_ASSETS) * 100);
            setProgress(currentProgress);

            if (loadedCount >= TOTAL_ASSETS) {
                // Add a small delay for minimum display time if it loads too fast
                setTimeout(() => {
                    setIsLoading(false);
                }, 800);
            }
        };

        const preloadAssets = () => {
            // 1. Preload Video
            const video = document.createElement('video');
            video.src = "/BackgroundVideoHeroSection.mp4";
            video.preload = "auto";
            video.oncanplaythrough = updateProgress;
            video.onerror = updateProgress; // Advance even on error to prevent infinite loading
            video.load();

            // 2. Preload images
            for (let i = 1; i <= TOTAL_FRAMES; i++) {
                const img = new Image();
                const frameNumber = i.toString().padStart(4, "0");

                img.onload = updateProgress;
                img.onerror = updateProgress; // Advance even on error

                img.src = `/frames/frame_${frameNumber}.jpg`;
                cache.push(img);
            }

            imageCache.current = cache;
        };

        // Start preloading immediately in the browser
        preloadAssets();

    }, []);

    return (
        <LoaderContext.Provider
            value={{
                isLoading,
                progress,
                imageCache: imageCache.current,
            }}
        >
            {children}
        </LoaderContext.Provider>
    );
}
