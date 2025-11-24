"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Particle {
    id: number;
    x: number;
    y: number;
}

export default function ParticlesCursor() {
    const [particles, setParticles] = useState<Particle[]>([]);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        let particleId = 0;
        let lastTime = Date.now();

        const handleMouseMove = (e: MouseEvent) => {
            setMousePos({ x: e.clientX, y: e.clientY });

            const now = Date.now();
            if (now - lastTime > 50) {
                // Throttle particle creation
                const newParticle: Particle = {
                    id: particleId++,
                    x: e.clientX,
                    y: e.clientY,
                };

                setParticles((prev) => [...prev.slice(-10), newParticle]);
                lastTime = now;
            }
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none z-[9997]">
            <AnimatePresence>
                {particles.map((particle) => (
                    <motion.div
                        key={particle.id}
                        className="absolute w-1 h-1 bg-rose-500 rounded-full"
                        initial={{
                            x: particle.x,
                            y: particle.y,
                            scale: 1,
                            opacity: 0.6,
                        }}
                        animate={{
                            scale: 0,
                            opacity: 0,
                        }}
                        exit={{ opacity: 0 }}
                        transition={{
                            duration: 0.8,
                            ease: "easeOut",
                        }}
                        style={{
                            boxShadow: "0 0 10px rgba(225, 29, 72, 0.5)",
                        }}
                    />
                ))}
            </AnimatePresence>
        </div>
    );
}
