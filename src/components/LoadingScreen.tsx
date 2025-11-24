"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function LoadingScreen() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 2500);

        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    className="fixed inset-0 z-[10001] bg-[#0a0a0a] flex items-center justify-center"
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                    <div className="relative">
                        {/* NK Initials */}
                        <motion.div
                            className="text-[120px] md:text-[180px] font-serif font-bold tracking-tighter text-[#ededed]"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                        >
                            NK
                        </motion.div>

                        {/* Loading bar */}
                        <motion.div
                            className="absolute -bottom-8 left-0 right-0 h-[2px] bg-neutral-800 overflow-hidden"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                        >
                            <motion.div
                                className="h-full bg-white"
                                initial={{ width: "0%" }}
                                animate={{ width: "100%" }}
                                transition={{ duration: 2, ease: "easeInOut" }}
                            />
                        </motion.div>

                        {/* Subtitle */}
                        <motion.p
                            className="absolute -bottom-16 left-0 right-0 text-center text-xs tracking-[0.3em] uppercase text-neutral-500"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1 }}
                        >
                            Content Creator
                        </motion.p>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
