"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001,
    });

    const circumference = 2 * Math.PI * 20;

    return (
        <div className="fixed top-8 right-8 z-[9998] w-14 h-14">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 50 50">
                {/* Background circle */}
                <circle
                    cx="25"
                    cy="25"
                    r="20"
                    fill="none"
                    stroke="#1a1a1a"
                    strokeWidth="2"
                />
                {/* Progress circle */}
                <motion.circle
                    cx="25"
                    cy="25"
                    r="20"
                    fill="none"
                    stroke="#e11d48"
                    strokeWidth="2"
                    strokeLinecap="round"
                    style={{
                        pathLength: scaleX,
                    }}
                    strokeDasharray={circumference}
                    strokeDashoffset={0}
                />
            </svg>
            {/* Center percentage */}
            <motion.div
                className="absolute inset-0 flex items-center justify-center text-[10px] font-medium text-neutral-500"
                style={{
                    opacity: useSpring(scrollYProgress, { stiffness: 100, damping: 30 }),
                }}
            >
                <motion.span>
                    {scrollYProgress.get() > 0 && Math.round(scrollYProgress.get() * 100)}
                </motion.span>
            </motion.div>
        </div>
    );
}
