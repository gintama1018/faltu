"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

export default function Hero() {
    const containerRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
    const yFast = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

    const name = "NEHA KHAN";
    const letters = name.split("");

    return (
        <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-[#0a0a0a]">
            {/* Background Image - Enhanced visibility */}
            <motion.div
                style={{ scale, y }}
                className="absolute inset-0 z-0"
            >
                <Image
                    src="/images/generated1.png"
                    alt="Neha Khan"
                    fill
                    className="object-cover opacity-40"
                    priority
                />
            </motion.div>

            {/* Enhanced Gradient Overlays */}
            <motion.div
                style={{ y: yFast }}
                className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-[#0a0a0a] z-[1]"
            />

            {/* Radial Spotlight Effect - Creates cinematic focus */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(10,10,10,0.8)_100%)] z-[2]" />

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
                <motion.div
                    style={{ opacity }}
                    className="space-y-6"
                >
                    {/* ✅ Enhancement #1: Live Badge with Pulsing Dot */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-rose-500/30 bg-rose-500/5 backdrop-blur-sm"
                    >
                        <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
                        <span className="text-xs tracking-[0.2em] uppercase text-rose-400">Free Fire Content Creator</span>
                    </motion.div>

                    {/* Animated Text Reveal */}
                    <h1 className="text-7xl md:text-[10rem] leading-none font-medium tracking-tighter text-[#ededed] overflow-hidden">
                        {letters.map((letter, index) => (
                            <motion.span
                                key={index}
                                className="inline-block"
                                initial={{ y: "100%", opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{
                                    duration: 0.8,
                                    delay: 0.5 + index * 0.05,
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                            >
                                {letter === " " ? "\u00A0" : letter}
                            </motion.span>
                        ))}
                    </h1>

                    <motion.p
                        className="text-lg md:text-xl text-neutral-300 font-light tracking-widest max-w-lg mx-auto"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1.2 }}
                    >
                        19 • Free Fire YouTuber • Gamer
                    </motion.p>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                style={{ opacity: useTransform(scrollYProgress, [0, 0.1], [1, 0]) }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
            >
                <div className="flex flex-col items-center gap-2">
                    <span className="text-[10px] uppercase tracking-widest text-neutral-500">Scroll</span>
                    <div className="w-[1px] h-12 bg-neutral-700 overflow-hidden">
                        <motion.div
                            animate={{ y: ["-100%", "100%"] }}
                            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                            className="w-full h-1/2 bg-white"
                        />
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
