"use client";

import { motion, useInView, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

function AnimatedNumber({ value, suffix = "" }: { value: number; suffix?: string }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });
    const spring = useSpring(0, { duration: 2000 });
    const display = useTransform(spring, (latest) => Math.floor(latest).toLocaleString() + suffix);

    useEffect(() => {
        if (isInView) {
            spring.set(value);
        }
    }, [isInView, spring, value]);

    return <motion.span ref={ref}>{display}</motion.span>;
}

export default function Stats() {
    return (
        <section className="py-32 bg-[#0a0a0a] border-y border-neutral-900">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="max-w-5xl mx-auto"
                >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-20">
                        {/* Subscribers */}
                        <div className="text-center">
                            <div className="text-6xl md:text-7xl font-serif font-bold text-[#ededed] mb-4">
                                <AnimatedNumber value={25} suffix="K+" />
                            </div>
                            <p className="text-sm tracking-[0.2em] uppercase text-neutral-500">Subscribers</p>
                        </div>

                        {/* Videos */}
                        <div className="text-center">
                            <div className="text-6xl md:text-7xl font-serif font-bold text-[#ededed] mb-4">
                                <AnimatedNumber value={150} suffix="+" />
                            </div>
                            <p className="text-sm tracking-[0.2em] uppercase text-neutral-500">Videos</p>
                        </div>

                        {/* Views */}
                        <div className="text-center">
                            <div className="text-6xl md:text-7xl font-serif font-bold text-[#ededed] mb-4">
                                <AnimatedNumber value={2} suffix="M+" />
                            </div>
                            <p className="text-sm tracking-[0.2em] uppercase text-neutral-500">Total Views</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
