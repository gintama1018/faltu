"use client";

import { motion } from "framer-motion";

const socialLinks = [
    { name: "Instagram", href: "https://instagram.com/neha_khan25k", external: true },
    { name: "YouTube", href: "#" },
    { name: "Email", href: "mailto:hello@nehakhan.com" },
];

export default function Contact() {
    return (
        <section id="contact" className="py-32 bg-[#0a0a0a] text-[#ededed] border-t border-neutral-900">
            <div className="container mx-auto px-4 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="max-w-2xl mx-auto"
                >
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-xs font-medium tracking-[0.2em] text-neutral-500 block mb-6"
                    >
                        CONTACT
                    </motion.span>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="text-5xl md:text-8xl font-serif mb-12"
                    >
                        Let's Connect.
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                        className="text-neutral-400 mb-12 text-lg font-light"
                    >
                        Open for collaborations, sponsorships, and gaming partnerships.
                    </motion.p>

                    <motion.a
                        href="https://instagram.com/neha_khan25k"
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 }}
                        whileHover={{ scale: 1.05, borderColor: "#ededed" }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-block px-10 py-4 border border-neutral-800 hover:bg-neutral-900 hover:border-neutral-700 transition-all duration-300 tracking-widest uppercase text-sm"
                    >
                        Follow on Instagram
                    </motion.a>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.6 }}
                        className="mt-20 flex justify-center gap-10 text-neutral-600 text-sm tracking-widest uppercase"
                    >
                        {socialLinks.map((link, index) => (
                            <motion.a
                                key={link.name}
                                href={link.href}
                                target={link.external ? "_blank" : undefined}
                                rel={link.external ? "noopener noreferrer" : undefined}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.7 + index * 0.1 }}
                                whileHover={{ color: "#ededed", y: -2 }}
                                className="transition-colors"
                            >
                                {link.name}
                            </motion.a>
                        ))}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
