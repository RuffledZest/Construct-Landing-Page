"use client";

import React from "react";
import { useLoader } from "./loader-provider";
import { motion, AnimatePresence } from "framer-motion";

export default function GlobalLoader() {
    const { isLoading, progress } = useLoader();

    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="fixed inset-0 z-9999 flex flex-col items-center justify-center bg-black text-white font-sans"
                >
                    <div className="flex flex-col items-center justify-center space-y-8">
                        {/* Logo / Branding */}
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="text-2xl md:text-3xl font-serif italic tracking-wide text-white"
                        >
                            ConstructComputer
                        </motion.div>

                        {/* Progress Bar Container */}
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="flex flex-col items-center w-64 max-w-[80vw]"
                        >
                            <div className="w-full relative h-px bg-white/20 mb-4 rounded-full overflow-hidden">
                                <motion.div
                                    className="absolute top-0 left-0 h-full bg-white transition-all duration-100 ease-out"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>

                            {/* Percentage */}
                            <div className="flex w-full justify-between items-end text-[12px] font-medium text-gray-400 tracking-widest uppercase">
                                <span>Loading Experience</span>
                                <span className="text-white tabula-nums">{progress}%</span>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
