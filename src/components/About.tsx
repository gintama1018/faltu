"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

export default function About() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="about" className="py-32 bg-[#0a0a0a] text-[#ededed] relative overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-20 items-center max-w-6xl mx-auto" ref={ref}>
                    {/* Content Side */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <span className="text-xs font-medium tracking-[0.2em] text-neutral-500 block mb-6">
                            THE GAMER
                        </span>
                        <h2 className="text-5xl md:text-7xl font-serif mb-10 leading-tight">
                            Bringing epic <br /> <span className="italic text-neutral-500">gameplay.</span>
                        </h2>

                        <div className="space-y-8 text-neutral-400 font-light text-lg leading-relaxed max-w-md">
                            <p>
                                Hey there! I'm Neha, a 19-year-old Free Fire content creator who loves bringing epic gameplay and entertaining moments to life. What started as a passion for gaming has grown into a journey of creating content that resonates with the Free Fire community.
                            </p>
                            <p>
                                From intense battles to funny moments and pro tips, I pour my heart into every video. Join me on this gaming adventure as I share my Free Fire world, one match at a time.
                            </p>
                        </div>

                        <div className="mt-12 flex flex-wrap gap-4">
                            {["Free Fire", "Gaming", "Streaming", "Montages"].map((skill, index) => (
                                <motion.span
                                    key={skill}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                                    whileHover={{ scale: 1.05, borderColor: "#ededed" }}
                                    className="text-sm tracking-widest uppercase border-b border-neutral-800 pb-1 text-neutral-500 transition-colors cursor-default"
                                >
                                    {skill}
                                </motion.span>
                            ))}
                        </div>
                    </motion.div>

                    {/* Image Side */}
                    <div className="relative h-[800px] w-full">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                            whileHover={{ scale: 1.02 }}
                            className="relative w-full h-full grayscale hover:grayscale-0 transition-all duration-1000"
                        >
                            <Image
                                src="/images/photo1.jpg"
                                alt="Neha Khan"
                                fill
                                className="object-cover shadow-2xl"
                            />
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
