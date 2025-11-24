"use client";

import { motion } from "framer-motion";
import { Play, Youtube } from "lucide-react";
import Image from "next/image";

const videos = [
    {
        title: "A Day in My Life | VLOG",
        views: "125K views",
        thumbnail: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&q=80",
        link: "https://youtube.com",
    },
    {
        title: "Travel With Me to Paris",
        views: "89K views",
        thumbnail: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80",
        link: "https://youtube.com",
    },
    {
        title: "My Morning Routine 2024",
        views: "250K views",
        thumbnail: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&q=80",
        link: "https://youtube.com",
    },
    {
        title: "Q&A: Get to Know Me",
        views: "50K views",
        thumbnail: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80",
        link: "https://youtube.com",
    },
];

export default function Videos() {
    return (
        <section id="videos" className="py-32 bg-white text-neutral-900">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    className="text-center mb-20"
                >
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <div className="p-3 bg-red-50 rounded-full">
                            <Youtube className="w-6 h-6 text-red-600" />
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Latest Videos</h2>
                    </div>
                    <p className="text-neutral-500 max-w-2xl mx-auto text-lg font-light">
                        Check out my latest uploads. Don't forget to like and subscribe!
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
                    {videos.map((video, index) => (
                        <motion.a
                            key={video.title}
                            href={video.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                            className="group relative block aspect-video rounded-2xl overflow-hidden bg-neutral-100 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1"
                        >
                            <Image
                                src={video.thumbnail}
                                alt={video.title}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500 flex items-center justify-center opacity-0 group-hover:opacity-100">
                                <div className="w-16 h-16 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-all duration-300">
                                    <Play className="w-6 h-6 text-red-600 fill-current ml-1" />
                                </div>
                            </div>

                            {/* Content */}
                            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                                <h3 className="text-lg font-semibold mb-1 text-white line-clamp-1">
                                    {video.title}
                                </h3>
                                <p className="text-sm text-gray-200 font-light">{video.views}</p>
                            </div>
                        </motion.a>
                    ))}
                </div>

                <div className="text-center mt-16">
                    <a
                        href="https://youtube.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-8 py-3 bg-white border border-neutral-200 rounded-full text-neutral-900 font-medium hover:bg-neutral-50 hover:border-neutral-300 transition-all shadow-sm"
                    >
                        Visit My Channel
                        <Youtube className="w-4 h-4" />
                    </a>
                </div>
            </div>
        </section>
    );
}
