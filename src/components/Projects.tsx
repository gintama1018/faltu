"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import Image from "next/image";

const projects = [
    {
        title: "E-Commerce Platform",
        description: "A modern e-commerce solution with real-time inventory and seamless checkout.",
        tags: ["Next.js", "Stripe", "Tailwind"],
        image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80",
        links: { demo: "#", github: "#" },
    },
    {
        title: "Task Management App",
        description: "Collaborative task management tool for remote teams.",
        tags: ["React", "Firebase", "Framer Motion"],
        image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&q=80",
        links: { demo: "#", github: "#" },
    },
    {
        title: "AI Dashboard",
        description: "Analytics dashboard powered by machine learning insights.",
        tags: ["Python", "D3.js", "FastAPI"],
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
        links: { demo: "#", github: "#" },
    },
];

export default function Projects() {
    return (
        <section id="projects" className="py-24 bg-zinc-950 text-white">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Work</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        A selection of projects that showcase my passion for building exceptional digital experiences.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2, duration: 0.8 }}
                            className="group relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition-colors"
                        >
                            <div className="aspect-video relative overflow-hidden">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                                    <a
                                        href={project.links.demo}
                                        className="p-3 bg-white text-black rounded-full hover:bg-gray-200 transition-colors"
                                        title="View Demo"
                                    >
                                        <ExternalLink className="w-5 h-5" />
                                    </a>
                                    <a
                                        href={project.links.github}
                                        className="p-3 bg-white text-black rounded-full hover:bg-gray-200 transition-colors"
                                        title="View Code"
                                    >
                                        <Github className="w-5 h-5" />
                                    </a>
                                </div>
                            </div>

                            <div className="p-6">
                                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                                <p className="text-gray-400 text-sm mb-4">{project.description}</p>
                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="text-xs px-2 py-1 bg-white/5 rounded-md text-gray-300"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
