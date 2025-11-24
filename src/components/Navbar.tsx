"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

const navItems = [
    { name: "About", href: "#about" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact", href: "#contact" },
];

export default function Navbar() {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-8 py-6 mix-blend-difference text-white"
        >
            <Link
                href="/"
                className="relative text-xl font-serif font-bold tracking-tighter overflow-hidden"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                <span className="relative z-10">NEHA KHAN</span>

                {/* Neuron Network Effect */}
                {isHovered && (
                    <motion.div
                        className="absolute inset-0 pointer-events-none"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        {/* Animated lines/neurons */}
                        {[...Array(8)].map((_, i) => (
                            <motion.div
                                key={i}
                                className="absolute h-[1px] bg-gradient-to-r from-transparent via-rose-400 to-transparent"
                                style={{
                                    top: `${Math.random() * 100}%`,
                                    left: 0,
                                    width: '100%',
                                }}
                                initial={{ scaleX: 0, opacity: 0 }}
                                animate={{
                                    scaleX: [0, 1, 0],
                                    opacity: [0, 1, 0],
                                }}
                                transition={{
                                    duration: 1.5,
                                    delay: i * 0.1,
                                    repeat: Infinity,
                                    repeatDelay: 0.5,
                                }}
                            />
                        ))}

                        {/* Glowing dots */}
                        {[...Array(6)].map((_, i) => (
                            <motion.div
                                key={`dot-${i}`}
                                className="absolute w-1 h-1 rounded-full bg-rose-400"
                                style={{
                                    top: `${Math.random() * 100}%`,
                                    left: `${Math.random() * 100}%`,
                                }}
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{
                                    scale: [0, 1.5, 0],
                                    opacity: [0, 1, 0],
                                }}
                                transition={{
                                    duration: 2,
                                    delay: i * 0.15,
                                    repeat: Infinity,
                                    repeatDelay: 0.3,
                                }}
                            />
                        ))}
                    </motion.div>
                )}
            </Link>

            <div className="flex gap-8">
                {navItems.map((item) => (
                    <Link
                        key={item.name}
                        href={item.href}
                        className="text-sm font-medium tracking-widest uppercase hover:opacity-50 transition-opacity"
                    >
                        {item.name}
                    </Link>
                ))}
            </div>
        </motion.nav>
    );
}
