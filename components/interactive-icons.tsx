"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function InteractiveIcons() {
    const [isXHovered, setIsXHovered] = useState(false);

    return (
        <div className="relative flex min-h-[80vh] w-full flex-col items-center justify-center bg-black py-20 px-4 text-center font-sans">

            {/* Container for the text block to anchor absolute elements relative to it */}
            <div className="relative max-w-4xl text-[36px] sm:text-[44px] md:text-[56px] leading-[1.3] font-normal text-white drop-shadow-md">

                {/* ROW 1 */}
                <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
                    <span>Now, Managing Your</span>
                    {/* Mail Icon Wrapper */}
                    <span className="relative flex items-center justify-center">
                        <span className="font-serif italic text-[#63e1ff]">Mails,</span>
                        <motion.div
                            className="absolute z-10 w-[70px] h-[70px] sm:w-[90px] sm:h-[90px] drop-shadow-2xl cursor-pointer"
                            style={{ left: "60%" }}
                            initial={{ rotate: -10, y: 0 }}
                            whileHover={{
                                rotate: 5,
                                x: 15,
                                y: -5,
                                scale: 1.05,
                                transition: { type: "spring", stiffness: 300, damping: 15 },
                            }}
                        >
                            <Image src="/MailIcon.png" alt="Mail" fill className="object-contain" />
                        </motion.div>
                    </span>
                    <span>Making</span>
                    <span className="font-serif italic text-[#63e1ff]">Workflows,</span>
                </div>

                {/* ROW 2 */}
                <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 mt-4 sm:mt-6">
                    <span>Handling</span>
                    {/* Github Icon Wrapper */}
                    <span className="relative flex items-center justify-center group">
                        {/* The text has a bit of extra margin to make room for the icon */}
                        <span className="font-serif italic text-[#63e1ff] pr-4 sm:pr-8">Codebases,</span>
                        <motion.div
                            className="absolute z-10 w-[70px] h-[70px] sm:w-[90px] sm:h-[90px] drop-shadow-2xl cursor-pointer"
                            style={{ left: "20%" }}
                            initial={{ rotate: 10, x: 0, y: 0 }}
                            whileHover={{
                                x: 90, // shifts right to reveal the text
                                rotate: 15,
                                scale: 1.05,
                                transition: { type: "spring", stiffness: 300, damping: 20 },
                            }}
                        >
                            <Image src="/GithubIcon.png" alt="Github" fill className="object-contain" />
                        </motion.div>
                    </span>

                    <span>Accessing</span>
                    {/* X Icon Wrapper */}
                    <span
                        className="relative flex items-center justify-center"
                        onMouseEnter={() => setIsXHovered(true)}
                        onMouseLeave={() => setIsXHovered(false)}
                    >
                        <span className="font-serif italic text-[#63e1ff]">Socials,</span>
                        <motion.div
                            className="absolute z-10 w-[60px] h-[60px] sm:w-[80px] sm:h-[80px] drop-shadow-2xl cursor-pointer"
                            style={{ left: "80%" }}
                            initial={{ rotate: -5, y: 0 }}
                            whileHover={{
                                rotate: 5,
                                x: 10,
                                y: -5,
                                scale: 1.05,
                                transition: { type: "spring", stiffness: 300, damping: 15 },
                            }}
                        >
                            <Image src="/XIcon.png" alt="X (Twitter)" fill className="object-contain" />

                            {/* Chat Popups */}
                            <AnimatePresence>
                                {isXHovered && (
                                    <div className="absolute top-[-30px] right-[-140px] flex flex-col gap-2 pointer-events-none">
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.8, x: -10 }}
                                            animate={{ opacity: 1, scale: 1, x: 0 }}
                                            exit={{ opacity: 0, scale: 0.8, x: -10 }}
                                            transition={{ type: "spring", stiffness: 400, damping: 20 }}
                                            className="relative rounded-[2rem] border border-white/20 bg-black/80 px-4 py-2 text-[12px] sm:text-[14px] text-white backdrop-blur-md shadow-lg"
                                        >
                                            gained 1 <span className="text-[#63e1ff]">follower</span>
                                            {/* Chat tail */}
                                            <div className="absolute bottom-[-6px] left-[15px] w-3 h-3 border-b border-l border-white/20 bg-black/80 -rotate-45" />
                                        </motion.div>

                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.8, x: -10 }}
                                            animate={{ opacity: 1, scale: 1, x: 0 }}
                                            exit={{ opacity: 0, scale: 0.8, x: -10 }}
                                            transition={{ type: "spring", stiffness: 400, damping: 20, delay: 0.05 }}
                                            className="relative rounded-[2rem] border border-white/20 bg-black/80 px-4 py-2 text-[12px] sm:text-[14px] text-white backdrop-blur-md shadow-lg self-end"
                                        >
                                            repost done!
                                            {/* Chat tail */}
                                            <div className="absolute top-[-6px] left-[15px] w-3 h-3 border-t border-l border-white/20 bg-black/80 rotate-45" />
                                        </motion.div>
                                    </div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    </span>
                </div>

                {/* ROW 3 */}
                <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 mt-4 sm:mt-6">
                    <span>Deep Searching on</span>
                    {/* Safari Icon Wrapper */}
                    <span className="relative flex items-center justify-center">
                        <span className="font-serif italic text-[#63e1ff]">Browser.</span>
                        <motion.div
                            className="absolute z-10 w-[70px] h-[70px] sm:w-[90px] sm:h-[90px] drop-shadow-2xl cursor-pointer"
                            style={{ left: "-40%", top: "-10%" }}
                            initial={{ rotate: 0 }}
                            whileHover={{
                                rotate: 270,
                                scale: 1.1,
                                transition: { type: "spring", stiffness: 200, damping: 12 },
                            }}
                        >
                            <Image src="/SafariIcon.png" alt="Safari" fill className="object-contain" />
                        </motion.div>
                    </span>
                </div>
            </div>
        </div>
    );
}
