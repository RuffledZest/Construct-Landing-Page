import { useRef, useEffect, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLoader } from "./loader-provider";
import { useLenis } from "./smooth-scroller";
import MenuBar from "./menu-bar";
import Dock from "./dock";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 1021;

// Overlay fade-in synced to the laptop-to-fullscreen zoom animation.
const OVERLAY_FADE_START = 0.02;
const OVERLAY_FADE_END = 0.03;

// Forward-only speed cap: 4% of animation per second.
const MAX_PROGRESS_PER_SECOND = 0.03;

// --- Progress phases (within a single pinned ScrollTrigger) ---
// 0 → VIDEO_END:        All 1021 video frames play
// VIDEO_END → BLACKOUT_END: Screen fades to black
// CHILDREN_START → CHILDREN_END: Next content fades/slides in on black bg
// CHILDREN_END → 1.0:   Hold (content visible, still pinned)
const VIDEO_END = 0.55;
const BLACKOUT_START = VIDEO_END;
const BLACKOUT_END = 0.67;
const CHILDREN_START = BLACKOUT_END;
const CHILDREN_END = 0.82;

// Block forward scrolling when the animation falls this far behind scroll.
const LOCK_THRESHOLD = 0.06;
// Resume when the gap closes to this.
const UNLOCK_THRESHOLD = 0.01;

export default function ScrollVideo({ children }: { children?: ReactNode }) {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const menuBarRef = useRef<HTMLDivElement>(null);
    const dockRef = useRef<HTMLDivElement>(null);
    const blackOverlayRef = useRef<HTMLDivElement>(null);
    const childrenRef = useRef<HTMLDivElement>(null);
    const { imageCache, isLoading, loadedFrames, requestPriorityLoad } = useLoader();

    // Keep a ref to lenis so the GSAP effect always has the latest instance
    // without needing lenis as a dependency (which would tear down ScrollTrigger).
    const lenis = useLenis();
    const lenisRef = useRef(lenis);
    lenisRef.current = lenis;

    // Keep loadedFrames in a ref so the rAF loop sees latest without re-creating ScrollTrigger
    const loadedFramesRef = useRef(loadedFrames);
    loadedFramesRef.current = loadedFrames;

    // Set canvas dimensions and draw first frame when loader finishes
    useEffect(() => {
        if (!isLoading && imageCache[0] && canvasRef.current) {
            const ctx = canvasRef.current.getContext("2d");
            canvasRef.current.width = imageCache[0].width || 3406;
            canvasRef.current.height = imageCache[0].height || 2160;
            if (ctx) ctx.drawImage(imageCache[0], 0, 0);
        }
    }, [isLoading, imageCache]);

    useGSAP(
        () => {
            const canvas = canvasRef.current;
            const container = containerRef.current;

            if (!canvas || !container || !imageCache[0] || isLoading) return;

            const ctx = canvas.getContext("2d");
            if (!ctx) return;

            let currentFrameIndex = -1;
            let targetProgress = 0;
            let displayedProgress = 0;
            let lastTimestamp = 0;
            let rafId = 0;
            let initialized = false;
            let scrollLocked = false;
            let lastPriorityRequest = -1;

            // --- Scroll lock helpers ---
            // Only blocks FORWARD scroll; backward scroll always allowed.

            const lockScroll = () => {
                if (scrollLocked) return;
                scrollLocked = true;
                lenisRef.current?.stop();
            };

            const unlockScroll = () => {
                if (!scrollLocked) return;
                scrollLocked = false;
                lenisRef.current?.start();
            };

            // Capture-phase wheel listener: block forward, allow backward.
            const onWheel = (e: WheelEvent) => {
                if (!scrollLocked) return;

                if (e.deltaY > 0) {
                    // Forward scroll while locked — swallow the event entirely
                    // so Lenis never sees it and the scroll position stays put.
                    e.preventDefault();
                    e.stopPropagation();
                } else if (e.deltaY < 0) {
                    // Backward scroll — user wants to go back up.
                    // Restart Lenis before the event reaches its bubble listener
                    // so it processes the backward scroll normally.
                    unlockScroll();
                }
            };

            // Touch equivalent
            let lastTouchY = 0;
            const onTouchStart = (e: TouchEvent) => {
                if (e.touches.length > 0) lastTouchY = e.touches[0].clientY;
            };
            const onTouchMove = (e: TouchEvent) => {
                if (!scrollLocked || e.touches.length === 0) return;

                const touchY = e.touches[0].clientY;
                const deltaY = lastTouchY - touchY; // positive = scrolling down
                lastTouchY = touchY;

                if (deltaY > 0) {
                    e.preventDefault();
                    e.stopPropagation();
                } else if (deltaY < 0) {
                    unlockScroll();
                }
            };

            window.addEventListener("wheel", onWheel, { passive: false, capture: true });
            window.addEventListener("touchstart", onTouchStart, { passive: true, capture: true });
            window.addEventListener("touchmove", onTouchMove, { passive: false, capture: true });

            // --- Overlay fade ---

            const updateOverlays = (progress: number) => {
                // Menu bar / dock: fade in early, fade out during blackout
                const fadeIn =
                    progress <= OVERLAY_FADE_START
                        ? 0
                        : progress >= OVERLAY_FADE_END
                            ? 1
                            : (progress - OVERLAY_FADE_START) /
                            (OVERLAY_FADE_END - OVERLAY_FADE_START);

                // Blackout overlay: 0 → 1 during blackout phase
                const blackout =
                    progress <= BLACKOUT_START
                        ? 0
                        : progress >= BLACKOUT_END
                            ? 1
                            : (progress - BLACKOUT_START) /
                            (BLACKOUT_END - BLACKOUT_START);

                // Menu bar / dock fade out as blackout fades in
                const uiOpacity = fadeIn * (1 - blackout);
                const hidden = uiOpacity < 0.01;
                const pointerEvents = hidden ? "none" : "auto";
                const visibility = hidden ? "hidden" : "visible";

                if (menuBarRef.current) {
                    menuBarRef.current.style.opacity = String(uiOpacity);
                    menuBarRef.current.style.pointerEvents = pointerEvents;
                    menuBarRef.current.style.display = hidden ? "none" : "";
                }
                if (dockRef.current) {
                    dockRef.current.style.opacity = String(uiOpacity);
                    dockRef.current.style.pointerEvents = pointerEvents;
                    dockRef.current.style.display = hidden ? "none" : "";
                }
                if (blackOverlayRef.current) {
                    blackOverlayRef.current.style.opacity = String(blackout);
                }

                // Children: fade + slide in after blackout completes
                const childrenProgress =
                    progress <= CHILDREN_START
                        ? 0
                        : progress >= CHILDREN_END
                            ? 1
                            : (progress - CHILDREN_START) /
                            (CHILDREN_END - CHILDREN_START);

                if (childrenRef.current) {
                    childrenRef.current.style.opacity = String(childrenProgress);
                    childrenRef.current.style.transform = `translateY(${60 * (1 - childrenProgress)}px)`;
                    childrenRef.current.style.pointerEvents = childrenProgress > 0.5 ? "auto" : "none";
                }
            };

            // --- Find nearest loaded frame ---
            const findNearestFrame = (target: number): number => {
                const loaded = loadedFramesRef.current;
                if (loaded.has(target)) return target;

                // Search outward from target
                for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
                    if (target - offset >= 0 && loaded.has(target - offset))
                        return target - offset;
                    if (target + offset < TOTAL_FRAMES && loaded.has(target + offset))
                        return target + offset;
                }
                return 0; // fallback to first frame
            };

            // --- Frame rendering ---

            const renderFrame = (progress: number) => {
                // Map progress 0–VIDEO_END to frame 0–TOTAL_FRAMES.
                // Past VIDEO_END the last frame stays visible (blackout takes over).
                const frameProgress = Math.min(progress / VIDEO_END, 1);
                let nextFrameIndex = Math.floor(frameProgress * TOTAL_FRAMES);
                if (nextFrameIndex >= TOTAL_FRAMES) nextFrameIndex = TOTAL_FRAMES - 1;
                if (nextFrameIndex < 0) nextFrameIndex = 0;

                // Request priority loading for frames around current position
                // (throttled: only when we've moved significantly)
                if (Math.abs(nextFrameIndex - lastPriorityRequest) > 20) {
                    lastPriorityRequest = nextFrameIndex;
                    requestPriorityLoad(nextFrameIndex, 40);
                }

                // Find the best available frame
                const frameToRender = findNearestFrame(nextFrameIndex);

                if (currentFrameIndex !== frameToRender) {
                    const imgToDraw = imageCache[frameToRender];
                    if (imgToDraw && imgToDraw.complete && imgToDraw.naturalWidth > 0) {
                        ctx.drawImage(imgToDraw, 0, 0, canvas.width, canvas.height);
                    }
                    currentFrameIndex = frameToRender;
                }

                updateOverlays(progress);
            };

            // --- rAF loop ---

            const tick = (timestamp: number) => {
                const dt = lastTimestamp ? (timestamp - lastTimestamp) / 1000 : 1 / 60;
                lastTimestamp = timestamp;

                const delta = targetProgress - displayedProgress;

                if (Math.abs(delta) > 0.0001) {
                    if (delta > 0) {
                        // Speed cap only during video frame phase; after that, follow freely
                        if (displayedProgress < VIDEO_END) {
                            const maxStep = MAX_PROGRESS_PER_SECOND * dt;
                            displayedProgress += Math.min(delta, maxStep);
                        } else {
                            displayedProgress = targetProgress;
                        }
                    } else {
                        // Scrolling backward — follow scroll instantly (no cap)
                        displayedProgress = targetProgress;
                    }
                    renderFrame(displayedProgress);
                }

                // Lock/unlock only during video phase
                if (displayedProgress < VIDEO_END) {
                    if (!scrollLocked && delta > LOCK_THRESHOLD) {
                        lockScroll();
                    }
                    if (scrollLocked && delta < UNLOCK_THRESHOLD) {
                        unlockScroll();
                    }
                } else if (scrollLocked) {
                    unlockScroll();
                }

                rafId = requestAnimationFrame(tick);
            };

            // --- ScrollTrigger ---

            ScrollTrigger.create({
                trigger: container,
                start: "top top",
                end: "+=5000",
                pin: true,
                pinSpacing: false,
                onUpdate: (self) => {
                    targetProgress = self.progress;

                    // First scroll callback: sync displayedProgress so we don't
                    // slowly crawl from frame 0 after a page refresh.
                    if (!initialized) {
                        displayedProgress = targetProgress;
                        initialized = true;
                        renderFrame(displayedProgress);
                    }
                },
            });

            renderFrame(0);
            rafId = requestAnimationFrame(tick);

            const timers = [
                setTimeout(() => ScrollTrigger.refresh(), 100),
                setTimeout(() => ScrollTrigger.refresh(), 500),
                setTimeout(() => ScrollTrigger.refresh(), 1000),
            ];

            return () => {
                cancelAnimationFrame(rafId);
                timers.forEach(clearTimeout);
                ScrollTrigger.getAll().forEach(t => t.kill());
                window.removeEventListener("wheel", onWheel, { capture: true });
                window.removeEventListener("touchstart", onTouchStart, { capture: true });
                window.removeEventListener("touchmove", onTouchMove, { capture: true });
                // Ensure Lenis is running if we clean up while locked
                if (scrollLocked) lenisRef.current?.start();
            };
        },
        { scope: containerRef, dependencies: [!isLoading, imageCache[0]] }
    );

    return (
        <div
            ref={containerRef}
            className="relative flex w-full h-screen items-center justify-center overflow-hidden bg-black"
        >
            <canvas
                ref={canvasRef}
                className="h-full w-full object-cover"
            />
            {/* macOS UI overlays — fade in as laptop zooms to full screen */}
            <div ref={menuBarRef} style={{ opacity: 0 }}>
                <MenuBar />
            </div>
            <div ref={dockRef} style={{ opacity: 0 }}>
                <Dock />
            </div>
            {/* Black fade-out: covers everything at end of animation for seamless transition */}
            <div
                ref={blackOverlayRef}
                className="absolute inset-0 z-30 bg-black pointer-events-none"
                style={{ opacity: 0 }}
            />
            {/* Children (next section content) — revealed on top of the black overlay */}
            {children && (
                <div
                    ref={childrenRef}
                    className="absolute inset-0 z-40 overflow-hidden"
                    style={{ opacity: 0 }}
                >
                    {children}
                </div>
            )}
        </div>
    );
}
