"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";

const photos = [
    { src: "/images/photo1.jpg", alt: "Portrait 1", title: "I", subtitle: "The Gaze" },
    { src: "/images/generated2.png", alt: "City Shot", title: "II", subtitle: "Urban Solitude" },
    { src: "/images/photo2.png", alt: "Landscape", title: "III", subtitle: "Golden Hour" },
    { src: "/images/generated1.png", alt: "Cinematic Close-up", title: "IV", subtitle: "Introspection" },
    { src: "/images/photo3.jpg", alt: "Portrait 2", title: "V", subtitle: "Serenity" },
    { src: "/images/generated3.png", alt: "Cozy Cafe", title: "VI", subtitle: "Morning Coffee" },
];

function TiltImage({ photo, index }: { photo: typeof photos[0]; index: number }) {
    const [rotateX, setRotateX] = useState(0);
    const [rotateY, setRotateY] = useState(0);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateXValue = ((y - centerY) / centerY) * -10;
        const rotateYValue = ((x - centerX) / centerX) * 10;

        setRotateX(rotateXValue);
        setRotateY(rotateYValue);
    };

    const handleMouseLeave = () => {
        setRotateX(0);
        setRotateY(0);
    };

    return (
        <motion.div
            className="relative h-[70vh] w-[50vh] flex-shrink-0 group perspective-1000"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                perspective: "1000px",
            }}
        >
            <motion.div
                className="relative h-full w-full overflow-hidden bg-neutral-900"
                animate={{
                    rotateX,
                    rotateY,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                style={{
                    transformStyle: "preserve-3d",
                }}
            >
                <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
            <div className="absolute -bottom-12 left-0">
                <span className="text-xs font-medium tracking-[0.2em] text-neutral-500 block mb-1">{photo.title}</span>
                <h3 className="text-3xl font-serif italic text-[#ededed]">{photo.subtitle}</h3>
            </div>
        </motion.div>
    );
}

export default function Gallery() {
    const targetRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    const x = useTransform(scrollYProgress, [0, 1], ["1%", "-95%"]);

    return (
        <section ref={targetRef} id="gallery" className="relative h-[300vh] bg-[#0a0a0a]">
            <div className="sticky top-0 flex h-screen items-center overflow-hidden">
                <motion.div style={{ x }} className="flex gap-20 pl-20">
                    {photos.map((photo, index) => (
                        <TiltImage key={index} photo={photo} index={index} />
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
